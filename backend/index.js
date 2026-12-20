require('dotenv').config();

const express = require('express');
const cors = require('cors');
const tasksRouter = require('./routes/tasks');
const exportRouter = require('./routes/export');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/tasks', tasksRouter);
app.use('/export', exportRouter);

// Если такого адреса нет
app.use((req, res) => {
  res.status(404).json({ error: 'Страница не найдена' });
});

// Общий обработчик ошибок (например, если прислали неправильный JSON)
app.use((err, req, res, next) => {
  console.log(err);
  res.status(err.status || 500).json({ error: 'Ошибка на сервере' });
});

app.listen(PORT, () => {
  console.log('Сервер запущен на порту ' + PORT);
});
