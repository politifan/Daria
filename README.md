# Landing page (FastAPI)

Две страницы под лендинг про профессию коллориста:
- `/` и `/services` — услуги
- `/training` — обучение

## Запуск

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Открой: http://127.0.0.1:8000

## Где править HTML

Шаблоны:
- `app/templates/services.html`
- `app/templates/training.html`

Статика:
- `app/static/css/style.css`
- `app/static/js/main.js`

