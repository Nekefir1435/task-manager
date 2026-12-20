# Task Manager (Уровень 1)

Простое веб-приложение для управления задачами.
Можно создавать задачи, смотреть список, менять статус и удалять.

## Что использовалось

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **База данных:** PostgreSQL
- **Доп. задание:** Python-скрипт для экспорта задач в CSV

## Структура проекта

```
task-manager/
├── backend/      — сервер Node.js (REST API)
├── frontend/     — приложение на React
├── database/     — SQL-скрипт для создания таблицы
├── python/       — скрипт экспорта задач в CSV
└── README.md
```

## Что нужно установить заранее

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Python](https://www.python.org/)

---

## Запуск

### 1. База данных

Создай базу `task_manager` (один раз):

```bash
psql -U postgres -c "CREATE DATABASE task_manager"
```

Создай таблицу из SQL-скрипта:

```bash
psql -U postgres -d task_manager -f database/init.sql
```

### 2. Backend (Node.js)

```bash
cd backend
npm install
```

Создай файл `.env` на основе `.env.example` и впиши свой пароль от PostgreSQL:

```
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=твой_пароль
DB_NAME=task_manager
```

Запусти сервер:

```bash
npm start
```

Сервер поднимется на `http://localhost:5000`.

### 3. Frontend (React)

В **другом** окне терминала:

```bash
cd frontend
npm install
npm run dev
```

Открой адрес, который покажет Vite (обычно `http://localhost:5173`).

---

## API (эндпоинты)

| Метод  | Адрес         | Что делает              |
|--------|---------------|-------------------------|
| GET    | `/tasks`      | список всех задач       |
| POST   | `/tasks`      | создать задачу          |
| PUT    | `/tasks/:id`  | изменить статус задачи  |
| DELETE | `/tasks/:id`  | удалить задачу          |

Пример создания задачи (тело запроса):

```json
{
  "title": "Изучить React",
  "description": "Пройти базовый курс"
}
```

Статусы задачи: `new`, `in_progress`, `done`.

---

## Экспорт задач в CSV (Python)

```bash
cd python
pip install -r requirements.txt
```

Укажи пароль к базе через переменную окружения и запусти скрипт.

Windows PowerShell:

```powershell
$env:DB_PASSWORD="твой_пароль"
python export_tasks.py
```

Linux / macOS:

```bash
DB_PASSWORD=твой_пароль python export_tasks.py
```

Рядом появится файл `tasks.csv` со всеми задачами.
