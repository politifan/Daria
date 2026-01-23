from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from uvicorn import run

app = FastAPI(title="Colorist Landing")

app.mount("/static", StaticFiles(directory="app/static"), name="static")
templates = Jinja2Templates(directory="app/templates")


@app.get("/", response_class=HTMLResponse)
def services(request: Request) -> HTMLResponse:
    return templates.TemplateResponse(
        "services.html",
        {"request": request, "page_title": "Услуги — Профессия коллорист"},
    )


@app.get("/services", response_class=HTMLResponse)
def services_alias(request: Request) -> HTMLResponse:
    return services(request)


@app.get("/training", response_class=HTMLResponse)
def training(request: Request) -> HTMLResponse:
    return templates.TemplateResponse(
        "training.html",
        {"request": request, "page_title": "Обучение — Профессия коллорист"},
    )


@app.get("/portfolio", response_class=HTMLResponse)
def portfolio(request: Request) -> HTMLResponse:
    return templates.TemplateResponse(
        "portfolio.html",
        {"request": request, "page_title": "Портфолио — Профессия коллорист"},
    )

if __name__ == "__main__":
    run(app, host="127.0.0.1", port=8000)
