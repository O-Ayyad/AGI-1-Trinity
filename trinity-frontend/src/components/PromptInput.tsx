import { useState } from "react";
import { ArrowUp, Play, Sparkles } from "lucide-react"
import "./PromptInput.css"

interface PromptInputProps{
    onSubmit: (prompt:string) => void;
}

function PromptInput({ onSubmit }: PromptInputProps) {
    const [prompt, setPrompt] = useState("");

    const handleSubmit = () => {
        if (!prompt.trim()) return;

        onSubmit(prompt.trim());
    };
    return (
        <section className="prompt-container">
            <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="What would you like Trinity to build"
                rows={4}
                aria-label="Task description"
            />

            <div className="prompt-actions">
                <span className="execution-label">
                    <Sparkles size={16} />
                    Multi-Agent Execution
                </span>
                <button
                    onClick={handleSubmit}
                    disabled={!prompt.trim()}
                >
                    <Play size={16} />
                    Run Trinity
                    <ArrowUp size={18} />
                </button>
            </div>
        </section>
    );
}
export default PromptInput;