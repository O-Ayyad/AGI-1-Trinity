
import {
    Check,
    LoaderCircle,
    Clock,
    XCircle
} from "lucide-react";

import type { Agent } from "../types/agent";
import "./AgentProgress.css";

interface AgentProgressProps {
    agents: Agent[];
}

const statusIcons = {
    Waiting: Clock,
    Running: LoaderCircle,
    Completed: Check,
    Failed: XCircle
};

function AgentProgress({ agents }: AgentProgressProps) {
    const completed = agents.filter(
        (agent) => agent.status === "Completed"
    ).length;

    const progress = agents.length
        ? (completed / agents.length) * 100
        : 0;

    return (
        <section className="agent-progress">
            <div className="progress-heading">
                <h3>Agent Workflow</h3>

                <span>
                    {completed} of {agents.length} completed
                </span>
            </div>

            <div className="agent-workflow">
                {agents.map((agent) => {
                    const Icon = statusIcons[agent.status];

                    return (
                        <div
                            key={agent.name}
                            className={`workflow-step ${agent.status.toLowerCase()}`}
                        >
                            <div className="workflow-icon">
                                <Icon size={24} />
                            </div>

                            <h4>{agent.name}</h4>
                            <span>{agent.status}</span>
                        </div>
                    );
                })}
            </div>

            <div
                className="progress-track"
                role="progressbar"
                aria-label="Agent execution progress"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </section>
    );
}

export default AgentProgress;
