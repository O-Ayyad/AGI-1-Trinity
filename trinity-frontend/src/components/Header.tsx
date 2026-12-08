import { Network } from "lucide-react";
import "./Header.css";

function Header() {
    return (
        <header className = "header">
            <div className="header-brand">
                <Network size={30} />
                <div>
                    <h1>Trinity</h1>
                    <p>Multi-Agent Orchestrator</p>
                </div>
            </div>
            <nav className="header-links" aria-label="Project links">
                <a href="http://localhost:5173">Demo</a>
                <a href="#project-details">Project</a>
                <a href="https://github.com/O-Ayyad/AGI-1-Trinity" target="_blank" rel="noreferrer">GitHub</a>
            </nav>
        </header>

    );
}
export default Header;
