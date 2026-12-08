import { useState } from "react";
import { ClipboardList, Code2, Copy, ShieldCheck } from "lucide-react";
import type { WorkflowResult } from "../services/workflow";
import "./ResultsPanel.css";

const tabs = [
    {id: "plan", label: "Task plan", icon: ClipboardList},
    {id: "code", label: "Source Code", icon: Code2},
    {id: "tests", label: "Test Results", icon: ShieldCheck},
] as const;

type ResultTab = (typeof tabs)[number]["id"];

function ResultsPanel({result}: {result:WorkflowResult}) {
    const [activeTab, setActiveTab] = useState<ResultTab>("plan");
    const [copied, setCopied]= useState(false);

    const handleCopy= async () => {
        try {
            await navigator.clipboard.writeText(result.code);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section className="results-panel">
            <h3>Execution Results</h3>

            <div className="results-tabs">
                {tabs.map(({id, label, icon: Icon}) => (
                    <button
                    key={id}
                    className={`result-tab ${activeTab === id ? "active-tab": ""}`}
                    aria-pressed={activeTab === id}
                    onClick={() => {
                        setActiveTab(id);
                        setCopied(false);
                    }}
                >
                    <Icon size={18} />
                    {label}
                </button>
                ))}
            </div>

            <div className="results-content">
                {activeTab === "plan" && (
                    <div className="plan-results">
                        <h4>Generated Task Plan</h4>
                        <pre style={{ whiteSpace: "pre-wrap" }}>{result.plan}
                        </pre>
                     </div>
                )}

                {activeTab === "code" && (
                    <div className="code-results">
                        <div className="code-heading">
                            <span>Generated source code</span>
                            <button onClick={handleCopy}>
                                <Copy size={16} />
                                {copied ? "Copied!": "Copy"}
                            </button>
                        </div>
                        <pre><code>{result.code}</code></pre>
                    </div>
                )}

                {activeTab === "tests" && (
                    <div className="test-results">
                        <h4>{result.test_result ? "Tester passed": "Tester failed"}</h4>
                        <p>{result.test_feedback}</p>
                        <p>Retries: {result.retry_count}</p>
                    </div>
                )}
            </div>
        </section>
    );
}
export default ResultsPanel;