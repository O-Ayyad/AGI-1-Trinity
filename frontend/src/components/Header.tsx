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
            <span className="header-label">
                
            </span>
        </header>

    );
}
export default Header;