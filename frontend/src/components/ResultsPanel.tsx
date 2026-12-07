import type { Agent } from "../types/agent";
import { useState } from "react";
import {
    ClipboardList,
    Code2,
    ShieldCheck,
    Copy,
    Clock,
    LoaderCircle,
    CheckCircle
} from "lucide-react";
import "./ResultsPanel.css";


type ResultTab = "plan" | "code" | "tests";

const tabs = [
    {
        id: "plan",
        label: "Task Plan",
        icon: ClipboardList
    },
    {
        id: "code",
        label: "Source Code",
        icon: Code2
    },
    {
        id: "tests",
        label: "Test Results",
        icon: ShieldCheck
    }
] as const;

const mockPlan = [
    {
        id: 1,
        description: "Define calculator operations",
        assigned_to: "Coder"
    },
    {
        id: 2,
        description: "Implement arithmetic functions",
        assigned_to: "Coder"
    },
    {
        id: 3,
        description: "Handle invalid inputs",
        assigned_to: "Coder"
    },
    {
        id: 4,
        description: "Create and execute unit tests",
        assigned_to: "Tester"
    }
];

const mockCode = `def add(a, b):
    return a + b

def subtract(a, b):
    return a - b`;
interface ResultsPanelProps {
    agents: Agent[];
}

function ResultsPanel({ agents }: ResultsPanelProps) {
    const [activeTab, setActiveTab] =
        useState<ResultTab>("plan");

    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(mockCode);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };
    const plannerCompleted = agents.some(
        (agent) =>
            agent.name === "Planner" &&
            agent.status === "Completed"
    );

    const coderCompleted = agents.some(
        (agent) =>
            agent.name === "Coder" &&
            agent.status === "Completed"
    );

    const testerCompleted = agents.some(
        (agent) =>
            agent.name === "Tester" &&
            agent.status === "Completed"
    );

    const allCompleted = agents.every(
        (agent) => agent.status === "Completed"
    );


return (
    <section className="results-panel">
        <h3>Execution Results</h3>

        <div className="results-tabs">
            {tabs.map((tab) => {
                const Icon = tab.icon;

                return (
                    <button
                        key={tab.id}
                        className={`result-tab ${activeTab === tab.id ? "active-tab" : ""
                            }`}
                        onClick={() => {
                            setActiveTab(tab.id);
                            setCopied(false);
                        }}
                        aria-pressed={activeTab === tab.id}
                    >
                        <Icon size={18} />
                        {tab.label}
                    </button>
                );
            })}
        </div>


        <div className="results-content">

            {activeTab === "plan" && (
                plannerCompleted ? (
                    <div className="plan-results">
                        <h4>Generated Task Plan</h4>

                        {mockPlan.map((task) => (
                            <div className="plan-task" key={task.id}>
                                <span className="task-number">
                                    {task.id}
                                </span>

                                <p>{task.description}</p>

                                <span className="assigned-agent">
                                    {task.assigned_to}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-results">
                        <LoaderCircle
                            size={32}
                            className="loading-icon"
                        />
                        <h4>Generating task plan</h4>
                        <p>
                            The Planner Agent is analyzing your request.
                        </p>
                    </div>
                )
            )}

            {activeTab === "code" && (
                coderCompleted ? (
                    <div className="code-results">
                        <div className="code-heading">
                            <span>calculator.py</span>

                            <button onClick={handleCopy}>
                                <Copy size={16} />
                                {copied ? "Copied!" : "Copy"}
                            </button>
                        </div>

                        <pre>
                            <code>{mockCode}</code>
                        </pre>
                    </div>
                ) : (
                    <div className="empty-results">
                        {plannerCompleted ? (
                            <LoaderCircle
                                size={32}
                                className="loading-icon"
                            />
                        ) : (
                            <Clock size={32} />
                        )}

                        <h4>
                            {plannerCompleted
                                ? "Generating source code"
                                : "Awaiting task plan"}
                        </h4>

                        <p>
                            {plannerCompleted
                                ? "The Coder Agent is implementing your solution."
                                : "The Coder Agent is waiting for the Planner."}
                        </p>
                    </div>
                )
            )}

            {activeTab === "tests" && (
                testerCompleted ? (
                    <div className="test-results">
                        <div className="test-summary">
                            <CheckCircle size={24} />

                            <div>
                                <h4>All sample tests passed</h4>
                                <p>4 passed · 0 failed</p>
                            </div>
                        </div>

                        {[
                            "test_add",
                            "test_subtract",
                            "test_multiply",
                            "test_divide"
                        ].map((test) => (
                            <div className="test-item" key={test}>
                                <CheckCircle size={18} />
                                <span>{test}</span>
                                <span className="test-passed">
                                    Passed
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-results">
                        {coderCompleted ? (
                            <LoaderCircle
                                size={32}
                                className="loading-icon"
                            />
                        ) : (
                            <Clock size={32} />
                        )}

                        <h4>
                            {coderCompleted
                                ? "Running tests"
                                : "Awaiting source code"}
                        </h4>

                        <p>
                            {coderCompleted
                                ? "The Tester Agent is validating your solution."
                                : "The Tester Agent is waiting for the Coder."}
                        </p>
                    </div>
                )
            )}

        </div>

        {allCompleted && (
            <div className="execution-complete">
                <CheckCircle size={20} />
                <span>
                    Simulated execution completed successfully.
                </span>
            </div>
        )}

    </section>
);
}

export default ResultsPanel;
