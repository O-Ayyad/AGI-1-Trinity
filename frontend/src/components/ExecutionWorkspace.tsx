
import { useState, useEffect } from "react";
import { Plus, MessageSquare } from "lucide-react";

import AgentProgress from "./AgentProgress";
import ResultsPanel from "./ResultsPanel";

import type { Agent } from "../types/agent";

import "./ExecutionWorkspace.css";

interface ExecutionWorkspaceProps {
    prompt: string;
    onReset: () => void;
}

function ExecutionWorkspace({
    prompt,
    onReset
}: ExecutionWorkspaceProps) {

    const [agents, setAgents] = useState<Agent[]>([
        { name: "Planner", status: "Running" },
        { name: "Coder", status: "Waiting" },
        { name: "Tester", status: "Waiting" }
    ]);

    useEffect(() => {
        const plannerTimer = setTimeout(() => {
            setAgents([
                { name: "Planner", status: "Completed" },
                { name: "Coder", status: "Running" },
                { name: "Tester", status: "Waiting" }
            ]);
        }, 3000);

        const coderTimer = setTimeout(() => {
            setAgents([
                { name: "Planner", status: "Completed" },
                { name: "Coder", status: "Completed" },
                { name: "Tester", status: "Running" }
            ]);
        }, 6000);

        const testerTimer = setTimeout(() => {
            setAgents([
                { name: "Planner", status: "Completed" },
                { name: "Coder", status: "Completed" },
                { name: "Tester", status: "Completed" }
            ]);
        }, 9000);

        return () => {
            clearTimeout(plannerTimer);
            clearTimeout(coderTimer);
            clearTimeout(testerTimer);
        };
    }, []);

    return (
        <section className="execution-workspace">

            <div className="workspace-heading">
                <h2>Task Execution</h2>

                <button
                    onClick={onReset}
                    className="new-task-button"
                >
                    <Plus size={18} />
                    New Task
                </button>
            </div>

            <div className="submitted-prompt">
                <div className="submitted-prompt-heading">
                    <MessageSquare size={18} />
                    <h3>Your Prompt</h3>
                </div>

                <p>{prompt}</p>
            </div>

            <AgentProgress agents={agents} />

            <ResultsPanel agents={agents} />

        </section>
    );
}

export default ExecutionWorkspace;
