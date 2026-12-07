import type { AgentStatus } from "../types/agent";


export interface WorkflowResult {
    plan: string;
    code: string;
    test_result: boolean;
    test_feedback: string;
    retry_count: number;
}

type WorkflowEvent =
    | { type: "progress"; agent: string; status: AgentStatus }
    | { type: "result"; result: WorkflowResult }
    | { type: "error"; error: string };

export async function runWorkflow(
    prompt: string,
    onProgress: (agent: string, status: AgentStatus) => void,
): Promise<WorkflowResult> {
    const response = await fetch("/api/run", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/x-ndjson",
        },
        body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error ?? `Workflow request failed (${response.status}).`);
    }
    if (!response.body) {
        throw new Error("The backend returned no response stream.");
    }

    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let pending = "";

    try {
        while (true) {
            const { value, done } = await reader.read();
            if (done) {
                throw new Error("The workflow stream ended before returning a result.")
            }
            pending += value;
            const lines = pending.split("\n");
            pending = lines.pop() ?? "";

            for (const line of lines) {
                if (!line.trim()) continue;

                const event: WorkflowEvent = JSON.parse(line);
                if (event.type === "progress") {
                    onProgress(event.agent, event.status);
                } else if (event.type === "result") {
                    return event.result;
                } else if (event.type === "error") {
                    throw new Error(event.error);
                }
            }
        }
    } finally {
        reader.releaseLock();
    }
}