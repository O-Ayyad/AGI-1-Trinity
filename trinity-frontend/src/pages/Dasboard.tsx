import { Network } from "lucide-react";
import PromptInput from "../components/PromptInput";
import ExecutionWorkspace from "../components/ExecutionWorkspace";
import ProjectDetails from "../components/ProjectDetails";
import "./Dashboard.css";
import { useState } from "react";
import { runWorkflow } from "../services/workflow";
import type { WorkflowResult } from "../services/workflow";
import type { Agent } from "../types/agent";

const initialAgents: Agent[] = [
    {name: "Planner", status: "Waiting"},
    {name: "Coder", status: "Waiting"},
    {name: "Tester", status: "Waiting"},
];


function Dashboard() {
    const [submittedPrompt, setSubmittedPrompt] = useState("");

    const [result, setResult]= useState<WorkflowResult | null>(null);
    const [error, setError]= useState("");

    const [agents, setAgents] = useState(initialAgents);

    const handleSubmit = async (prompt: string) => {
        setError("");
        setResult(null);
        setAgents(initialAgents);
        setSubmittedPrompt(prompt);

        try {
            const response= await runWorkflow(prompt, (name, status) => {
                setAgents((current) =>
                    current.map((agent) =>
                        agent.name === name ? {...agent, status }: agent
                )
            );
        });
        setResult(response);
        } catch (err) {
            setSubmittedPrompt("");
            setError(err instanceof Error ? err.message : "The workflow failed.")
        }
    };

    const handleReset= () => {
        setSubmittedPrompt("");
        setResult(null);
        setError("");
    };


    return (
        <main className={`dashboard ${submittedPrompt ? "dashboard-active" : " " }`}>
            {submittedPrompt ? (
                <ExecutionWorkspace
                prompt={submittedPrompt}
                result={result}
                agents={agents}
                onReset={handleReset}
                />
            ) : (
                <div className="landing-layout">
                    <div className="dashboard-content">
                        <section className="welcome-section">
                            <div className="trinity-logo">
                                <Network size={38}/>
                            </div>
                            <h1>From idea to execution.</h1>
                            <p>
                                Three intelligent agents. One coordinated solution.
                            </p>
                        </section>

                        <PromptInput onSubmit={handleSubmit} />

                        {error && <p role="alert">{error}</p>}
                        <p className="dashboard-footer">
                            Powered by LangGraph. Coordinated by Trinity
                        </p>
                    </div>
                    <ProjectDetails />
                </div>
            )}
        </main>
    );
}
export default Dashboard;
