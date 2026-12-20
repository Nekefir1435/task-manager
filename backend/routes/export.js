// Выгрузка задач в CSV через Python-скрипт export_tasks.py
const express = require('express');
const path = require('path');
const { execFile } = require('child_process');

const router = express.Router();

// Папка со скриптом. Без Docker это папка python в проекте,
// в Docker — /python (задаётся через PYTHON_FOLDER в docker-compose.yml)
const pythonFolder = process.env.PYTHON_FOLDER || path.join(__dirname, '..', '..', 'python');
const csvFile = path.join(pythonFolder, 'tasks.csv');

// Команда запуска Python. На Windows обычно 'python', на Linux/macOS и в Docker — 'python3'.
// Можно поменять в .env через PYTHON_PATH
const pythonCommand = process.env.PYTHON_PATH || 'python';

// GET /export/csv — запустить скрипт и отдать файл на скачивание
router.get('/csv', (req, res) => {
  // Скрипт получает настройки базы (DB_HOST, DB_PASSWORD и т.д.)
  // из тех же переменных окружения, что и backend
  execFile(pythonCommand, ['export_tasks.py'], { cwd: pythonFolder }, (err, stdout, stderr) => {
    if (err) {
      console.log('Ошибка экспорта:', stdout, stderr, err.message);
      return res.status(500).json({ error: 'Не удалось выгрузить задачи в CSV' });
    }

    // Отправляем файл браузеру как скачиваемый
    res.download(csvFile, 'tasks.csv');
  });
});

module.exports = router;
