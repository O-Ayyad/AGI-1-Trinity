"""
Coordinates the Planner, Coder, and Tester agents using LangGraph. Handles conditional routing, retries, and task completion.
"""

from langgraph.graph import StateGraph, START, END
from .state import OrchestratorState
from .finalize import finalize_node, failure_node
from .routing import route_after_test
from .retry import retry_node
from .planner_adapter import run_planner
from .coder_adapter import run_coder
from .tester_adapter import run_tester


def build_orchestrator(planner_agent, coder_agent, tester_agent, on_progress=None):
    """Build the workflow and optionally report agent progress."""

    def report_progress(agent, status):
        if on_progress is not None:
            on_progress(agent, status)


    def planner_node(state):
        report_progress("Planner", "Running")
        print("\n[Planner] Creating the task plan...", flush=True)
        result = run_planner(state, planner_agent)
        print(result["plan"], flush=True)
        report_progress("Planner", "Completed")
        return result

    def coder_node(state):
        report_progress("Coder", "Running")
        attempt = state["retry_count"] + 1
        print(f"\n[Coder] Working on attempt {attempt}...", flush=True)
        if state["retry_count"] > 0:
            print(
                f"Revision feedback: {state['test_feedback']}",
                flush=True,
            )
        result= run_coder(state, coder_agent)
        report_progress("Coder", "Completed")
        return result

    def tester_node(state):
        report_progress("Tester", "Running")
        print("\n[Tester] Evaluating the solution...", flush=True)
        result = run_tester(state, tester_agent)
        status = "PASS" if result["test_result"] else "FAIL"
        print(f"[Tester] {status}", flush=True)
        report_progress("Tester", "Completed" if result["test_result"] else "Failed")
        print(result["test_feedback"], flush=True)
        return result

    workflow = StateGraph(OrchestratorState)
    workflow.add_node("finalize", finalize_node)
    workflow.add_node("failure", failure_node)
    workflow.add_node("retry", retry_node)
    workflow.add_node("planner", planner_node)
    workflow.add_node("coder", coder_node)
    workflow.add_node("tester", tester_node)

    workflow.add_edge(START, "planner")
    workflow.add_edge("planner", "coder")
    workflow.add_edge("coder", "tester")
    workflow.add_edge("retry", "coder")
    workflow.add_edge("finalize", END)
    workflow.add_edge("failure", END)

    workflow.add_conditional_edges(
        "tester", route_after_test, {"finish": "finalize", "failed": "failure", "retry": "retry"}
    )
    return workflow.compile()
