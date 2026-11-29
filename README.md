# Pavlova Studio

Сайт Дарьи Павловой на FastAPI. Страницы: `/`, `/services`, `/portfolio`, `/training`, `/studio` и `/contacts`.

## Запуск

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Открой: http://127.0.0.1:8000

## Где править сайт

Цены и программы находятся в `noir/content.mjs`, разметка — в `noir/build.mjs`, оформление и интерактивность — в `app/static/noir/`.
После правки разметки или содержимого запустите `node noir/build.mjs` и добавьте обновлённые страницы из `app/noir_pages/` в коммит. Passenger использует готовые HTML-файлы.

