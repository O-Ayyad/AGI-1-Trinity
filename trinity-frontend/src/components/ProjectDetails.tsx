import { Code2, ExternalLink, FileText, Play } from "lucide-react";
import christinePhoto from "../assets/christine-gyimah.jpeg";
import rachelPhoto from "../assets/rachel-agbenu.jpeg";
import omarPhoto from "../assets/omar-ayyad.jpeg";
import adinPhoto from "../assets/adin-robovic.jpeg";
import "./ProjectDetails.css";

const team = [
    {
        name: "Christine Gyimah",
        role: "Team Leader · Orchestrator and Documentation",
        photo: christinePhoto,
    },
    {
        name: "Rachel Agbenu",
        role: "Developer · Planner and Frontend",
        photo: rachelPhoto,
    },
    {
        name: "Omar Ayyad",
        role: "Developer · Coder Agent",
        photo: omarPhoto,
    },
    {
        name: "Adin Robovic",
        role: "Developer and Tester · Tester Agent",
        photo: adinPhoto,
    },
];

const finalReportUrl = "";
const presentationVideoUrl = "";

function ProjectDetails() {
    return (
        <section className="project-details" id="project-details">
            <div className="project-details-content">
                <div className="project-heading">
                    <p className="project-eyebrow">AG1-01</p>
                    <h2>Autonomous Multi-Agent Task Orchestrator</h2>
                    <p>CS 4850 · Section 01 · Fall 2026 · Kennesaw State University</p>
                </div>

                <div className="team-grid">
                    {team.map((member) => (
                        <article className="team-member" key={member.name}>
                            <img src={member.photo} alt={member.name} />
                            <div>
                                <h3>{member.name}</h3>
                                <p>{member.role}</p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="project-resources">
                    <a href="http://localhost:5173">
                        <Play size={22} />
                        <span><strong>Launch Demo</strong><small>Open the locally running agent workflow</small></span>
                        <ExternalLink size={18} />
                    </a>
                    <a href="https://github.com/O-Ayyad/AGI-1-Trinity" target="_blank" rel="noreferrer">
                        <Code2 size={22} />
                        <span><strong>GitHub Repository</strong><small>View the project source code</small></span>
                        <ExternalLink size={18} />
                    </a>
                    {finalReportUrl ? (
                        <a href={finalReportUrl} target="_blank" rel="noreferrer">
                            <FileText size={22} />
                            <span><strong>Final Report</strong><small>Read the completed report</small></span>
                            <ExternalLink size={18} />
                        </a>
                    ) : (
                        <div className="resource-pending">
                            <FileText size={22} />
                            <span><strong>Final Report</strong><small>Link will be added when submitted</small></span>
                        </div>
                    )}
                    {presentationVideoUrl ? (
                        <a href={presentationVideoUrl} target="_blank" rel="noreferrer">
                            <Play size={22} />
                            <span><strong>Presentation Video</strong><small>Watch the final presentation</small></span>
                            <ExternalLink size={18} />
                        </a>
                    ) : (
                        <div className="resource-pending">
                            <Play size={22} />
                            <span><strong>Presentation Video</strong><small>Link will be added when uploaded</small></span>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default ProjectDetails;
