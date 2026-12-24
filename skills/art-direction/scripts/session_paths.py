from pathlib import Path

def artifact_root(project_dir):
    return Path(project_dir).resolve() / ".design"

def artifact_path(name, kind, project_dir):
    if kind != "art-direction" or not name or name.startswith(".") or "/" in name:
        raise ValueError("Expected a plain session name")
    return artifact_root(project_dir) / ("direction-" + name)
