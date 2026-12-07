import { Network } from "lucide-react";
import PromptInput from "../components/PromptInput";
import ExecutionWorkspace from "../components/ExecutionWorkspace";
import "./Dashboard.css";
import { useState } from "react";

function Dashboard() {
    const [submittedPrompt, setSubmittedPrompt] = useState("");

    const handleSubmit = (prompt: string) => {
        setSubmittedPrompt(prompt);
    };
    const handleReset = () => {
        setSubmittedPrompt("");
    };

    return (
        <main className={`dashboard ${submittedPrompt ? "dashboard-active" : " " }`}>
            {submittedPrompt ? (
                <ExecutionWorkspace
                prompt={submittedPrompt}
                onReset={handleReset}
                />
            ) : (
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
                    <p className="dashboard-footer">
                        Powered by LangGraph. Coordinated by Trinity
                    </p>
                </div>
            )}
        </main>
    );
}
export default Dashboard;