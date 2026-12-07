export type AgentStatus =
    | "Waiting"
    | "Running"
    | "Completed"
    | "Failed";

export interface Agent {
    name: string;
    status: AgentStatus;
}