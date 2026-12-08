import json
from contextlib import closing
from queue import Queue
from threading import Thread

from flask import Flask, Response, request

import cli

app = Flask(__name__)

@app.get("/api/health")
def health():
    return {"status": "ok"}

def workflow_result(prompt, on_progress=None):
    result= cli.run_workflow(prompt, cli.DEFAULT_BACKEND, on_progress=on_progress)
    with closing(cli.connect(cli.DEFAULT_DB)) as conn:
        response= result["final_output"] if result["test_result"] else None
        cli.store(conn, prompt, response)

    return {
        "plan": result["plan"],
        "code": result["code"],
        "test_result": result["test_result"],
        "test_feedback": result["test_feedback"],
        "retry_count": result["retry_count"],
    }

def stream_workflow(prompt):
    events= Queue()

    def on_progress(agent, status):
        events.put({"type": "progress", "agent": agent, "status": status})

    def run():
        try:
            result= workflow_result(prompt, on_progress)
            events.put({"type": "result", "result": result})
        except Exception:
            app.logger.exception("Workflow request failed")
            events.put({"type": "error", "error": "The workflow could not finish."})

    Thread(target=run, daemon=True).start()

    while True:
        event= events.get()
        yield json.dumps(event) + "\n"
        if event["type"] in ("result", "error"):
            return

@app.post("/api/run")
def run_task():
    data= request.get_json(silent=True)
    prompt= data.get("prompt") if isinstance(data,dict) else None
    if not isinstance(prompt, str) or not prompt.strip():
        return {"error": "Enter a prompt."}, 400

    prompt= prompt.strip()
    if request.headers.get("Accept") == "application/x-ndjson":
        return Response(stream_workflow(prompt), mimetype="application/x-ndjson")

    try:
        return workflow_result(prompt)
    except Exception:
        app.logger.exception("Workflow request failed")
        return {"error": "The workflow could not finish. Check the backend terminal."}, 500


# python -m flask --app web_api run --port 5000