
import type { WorkflowResult } from "../services/workflow";
import { Plus, MessageSquare, LoaderCircle } from "lucide-react";

import AgentProgress from "./AgentProgress";
import ResultsPanel from "./ResultsPanel";

import type { Agent } from "../types/agent";

import "./ExecutionWorkspace.css";

interface ExecutionWorkspaceProps {
    prompt: string;
    result: WorkflowResult | null;
    agents: Agent[];
    onReset: () => void;
}

function ExecutionWorkspace({
    prompt,
    result,
    agents,
    onReset
}: ExecutionWorkspaceProps) {
   return (
        <section className="execution-workspace">

            <div className="workspace-heading">
                <h2>Task Execution</h2>

                <button
                    onClick={onReset}
                    className="new-task-button"
                    disabled={result === null}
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

            {result ? (
                <ResultsPanel result={result} />
            ) : (
                <p className="workflow-loading" role="status">
                    <LoaderCircle size={22} aria-hidden="true" />
                    <span>Running the agent workflow...</span>
                </p>
            )}

        </section>
    );
}

export default ExecutionWorkspace;
