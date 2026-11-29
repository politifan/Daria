import re
from pathlib import Path
from threading import Lock
from time import monotonic

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from uvicorn import run

APP_DIR = Path(__file__).resolve().parent
PAGES = APP_DIR / "noir_pages"

app = FastAPI(title="Pavlova Studio")
app.mount("/static", StaticFiles(directory=APP_DIR / "static"), name="static")
_viewers: dict[str, float] = {}
_viewers_lock = Lock()


def page(name: str) -> FileResponse:
    return FileResponse(PAGES / f"{name}.html", media_type="text/html; charset=utf-8")


@app.get("/", response_class=FileResponse)
def home() -> FileResponse:
    return page("index")


@app.get("/services", response_class=FileResponse)
def services() -> FileResponse:
    return page("services")


@app.get("/training", response_class=FileResponse)
def training() -> FileResponse:
    return page("training")


@app.get("/portfolio", response_class=FileResponse)
def portfolio() -> FileResponse:
    return page("portfolio")


@app.get("/studio", response_class=FileResponse)
def studio() -> FileResponse:
    return page("studio")


@app.get("/contacts", response_class=FileResponse)
def contacts() -> FileResponse:
    return page("contacts")


@app.post("/api/viewers")
def viewers(session: str = "") -> dict[str, int | None]:
    # Existing clients send an anonymous per-tab heartbeat.
    if not re.fullmatch(r"[a-f0-9]{32}", session):
        return {"count": None}

    now = monotonic()
    with _viewers_lock:
        for key, seen in list(_viewers.items()):
            if now - seen > 75:
                del _viewers[key]
        _viewers[session] = now
        return {"count": len(_viewers)}


if __name__ == "__main__":
    run(app, host="127.0.0.1", port=8000)
