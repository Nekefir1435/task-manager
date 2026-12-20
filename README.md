# Task Manager (Уровень 1)

Простое веб-приложение для управления задачами.
Можно создавать задачи, смотреть список, менять статус и удалять.

## Что использовалось

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **База данных:** PostgreSQL
- **Доп. задание:** Python-скрипт для экспорта задач в CSV
- **Запуск:** Docker + Docker Compose

## Структура проекта

```
task-manager/
├── backend/      — сервер Node.js (REST API)
├── frontend/     — приложение на React
├── database/     — SQL-скрипт для создания таблицы
├── python/       — скрипт экспорта задач в CSV
├── docker-compose.yml — запуск всего проекта в Docker
└── README.md
```

## Что делает каждый файл

### database/

| Файл | Что делает |
|------|------------|
| `init.sql` | Создаёт таблицу `tasks`: `id` (первичный ключ, номер растёт сам), `title`, `description`, `status` (по умолчанию `new`, допустимы только `new` / `in_progress` / `done`), `created_at` (дата создания). Если таблица уже есть, удаляет её и создаёт заново. |

### backend/

| Файл | Что делает |
|------|------------|
| `index.js` | Точка входа. Загружает настройки из `.env`, включает CORS и разбор JSON, подключает маршруты `/tasks`, отвечает 404 на неизвестные адреса и обрабатывает остальные ошибки. |
| `db.js` | Подключение к PostgreSQL (пул соединений `pg.Pool`) с настройками из `.env`. |
| `routes/export.js` | Маршрут `GET /export/csv`: запускает Python-скрипт `export_tasks.py` и отдаёт получившийся `tasks.csv` на скачивание (кнопка «Скачать задачи в CSV» на сайте). |
| `routes/tasks.js` | REST API для задач: получение списка, создание, смена статуса, удаление. Проверяет входные данные и возвращает ошибки 400 / 404 / 500. |
| `package.json` | Описание проекта, зависимости (express, pg, cors, dotenv) и команда `npm start`. |
| `package-lock.json` | Точные версии установленных библиотек. |
| `.env.example` | Пример файла настроек: порт сервера и параметры подключения к базе. |
| `Dockerfile` | Сборка Docker-образа backend: Node.js, Python с psycopg2 (для выгрузки CSV), установка зависимостей, запуск `node index.js`. |

### frontend/

| Файл | Что делает |
|------|------------|
| `index.html` | HTML-страница с блоком `#root`, в который React выводит приложение. |
| `src/main.jsx` | Точка входа React: подключает стили и выводит компонент `App`. |
| `src/App.jsx` | Главный компонент. Хранит список задач, загружает их при открытии страницы, обрабатывает создание, смену статуса и удаление, показывает ошибки. Здесь же переключатели темы (светлая / тёмная) и вида списка (таблица / карточки) и фильтр по статусу. |
| `src/api.js` | Функции запросов к backend: `getTasks`, `createTask`, `updateTaskStatus`, `deleteTask`, `exportTasksCsv`. |
| `src/components/TaskForm.jsx` | Форма создания задачи: название (обязательно) и описание. |
| `src/components/TaskTable.jsx` | Таблица задач: смена статуса через select, кнопка удаления. |
| `src/components/TaskCards.jsx` | Те же задачи в виде карточек; цвет полоски слева зависит от статуса. |
| `src/components/StatusFilter.jsx` | Кнопки фильтра «Все / Новые / В работе / Готово» с количеством задач. |
| `src/index.css` | Стили страницы, цвета светлой и тёмной темы. |
| `vite.config.js` | Настройки сборщика Vite. |
| `package.json` | Зависимости (React, Vite) и команды `npm run dev` / `npm run build`. |
| `package-lock.json` | Точные версии установленных библиотек. |
| `.oxlintrc.json` | Настройки проверки кода (линтер oxlint). |
| `public/favicon.svg` | Иконка вкладки браузера. |
| `Dockerfile` | Сборка Docker-образа frontend: собирает React-приложение и раздаёт его через nginx. |

### python/

| Файл | Что делает |
|------|------------|
| `export_tasks.py` | Подключается к PostgreSQL, выгружает все задачи и сохраняет их в `tasks.csv`. |
| `requirements.txt` | Зависимость для скрипта (`psycopg2-binary`). |
| `Dockerfile` | Сборка Docker-образа для запуска скрипта экспорта. |

### Корень проекта

| Файл | Что делает |
|------|------------|
| `README.md` | Это описание. |
| `.gitignore` | Исключает из репозитория `node_modules`, `.env`, `dist`, CSV-файлы и кэш Python. |
| `docker-compose.yml` | Описывает 4 контейнера: `db` (PostgreSQL, при первом запуске выполняет `init.sql`), `backend`, `frontend` и `export` (Python-скрипт, запускается отдельно). |
| `.dockerignore` (в папках) | Не даёт копировать в образы `node_modules`, `.env` и другие лишние файлы. |

---

## Что нужно установить заранее

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Python](https://www.python.org/)

---

## Запуск через Docker (рекомендуется)

Нужен установленный [Docker Desktop](https://www.docker.com/products/docker-desktop/).
Node.js, PostgreSQL и Python ставить не нужно — всё запускается в контейнерах.

Из корня проекта:

```bash
docker compose up --build
```

Docker соберёт и запустит три контейнера:

| Контейнер | Что это | Адрес |
|-----------|---------|-------|
| `db` | PostgreSQL, таблица создаётся из `database/init.sql` автоматически | `localhost:5433` |
| `backend` | REST API на Express | `http://localhost:5000` |
| `frontend` | React-приложение | `http://localhost:5173` |

Открой `http://localhost:5173`.

Полезные команды (в другом окне терминала):

```bash
docker ps                          # список запущенных контейнеров
docker compose logs backend        # логи backend
docker compose logs db             # логи базы
docker compose run --rm export     # выгрузить задачи в python/tasks.csv
docker compose down                # остановить проект
docker compose down -v             # остановить и удалить базу (сброс всех задач)
```

---

## Запуск без Docker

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
| GET    | `/export/csv` | скачать все задачи в CSV (запускает Python-скрипт) |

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

**Кнопка на сайте.** Нажми «Скачать задачи в CSV» над списком задач — backend запустит
`python/export_tasks.py` и браузер скачает `tasks.csv`. В Docker всё уже настроено.
Без Docker нужен установленный Python и `pip install -r python/requirements.txt`;
если Python запускается не командой `python`, а, например, `py`, добавь в `backend/.env`
строку `PYTHON_PATH=py`.

**Вручную из консоли:**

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


---

## Как проверить работоспособность

**Если проект запущен через Docker:** `docker ps` должен показать контейнеры `db`, `backend` и `frontend` в состоянии `Up`, а `docker compose logs backend` — строку `Сервер запущен на порту 5000`. Дальше проверяй сайт, как в пункте 3. Для базы используй `docker compose exec db psql -U postgres -d task_manager -c "SELECT * FROM tasks"`.

**Если без Docker:**

1. **База данных.** После выполнения `init.sql` проверь, что таблица создана:

   ```bash
   psql -U postgres -d task_manager -c "\d tasks"
   ```

   Должна вывестись таблица с полями `id`, `title`, `description`, `status`, `created_at`.

2. **Backend.** После `npm start` в терминале появится `Сервер запущен на порту 5000`.
   Открой в браузере `http://localhost:5000/tasks` — должен вернуться список задач в формате JSON (сначала пустой: `[]`).

3. **Frontend.** Открой `http://localhost:5173` и проверь:
   - создать задачу через форму — она появится в таблице;
   - поменять статус через выпадающий список — после обновления страницы статус сохранится;
   - удалить задачу кнопкой «Удалить» — она исчезнет из списка;
   - дополнительно: фильтр по статусу, переключение «Таблица / Карточки» и тёмная тема.

4. **Python.** Запусти `export_tasks.py` (см. раздел выше). В консоли появится
   `Готово! Сохранено задач: N`, а в папке `python` — файл `tasks.csv` с задачами.

5. **Проверка через базу.** Задачи, созданные на сайте, видны и в PostgreSQL:

   ```bash
   psql -U postgres -d task_manager -c "SELECT * FROM tasks"
   ```
