def prepare_coder_input(state):
    if state["retry_count"] == 0:
        return {"original_task": state["original_task"], "plan": state["plan"]}
    coder_input = {
        "original_task": state["original_task"],
        "plan": state["plan"],
        "code": state["code"],
        "test_feedback": state["test_feedback"],
    }
    if "file_paths" in state:
        coder_input["file_paths"]= state["file_paths"]
    return coder_input

def run_coder(state, coder_agent):
    response = coder_agent(prepare_coder_input(state))
    if isinstance(response, dict) and isinstance(response.get("code"), str):
        update= {"code": response["code"]}
        if "file_paths" in response:
            paths= response["file_paths"]
            if not isinstance(paths, list) or not all(isinstance(path,str) for path in paths):
                raise ValueError("Invalid Coder file paths")
            update["file_paths"]= paths
        return update
    raise ValueError("Invalid Coder response")
