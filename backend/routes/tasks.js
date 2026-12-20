const express = require('express');
const pool = require('../db');

const router = express.Router();

// Статусы, которые можно ставить задаче
const allowedStatuses = ['new', 'in_progress', 'done'];

// Получить все задачи
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Не удалось получить задачи' });
  }
});

// Создать задачу
router.post('/', async (req, res) => {
  const title = req.body.title;
  const description = req.body.description;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Название задачи обязательно' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
      [title, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Не удалось создать задачу' });
  }
});

// Изменить статус задачи
router.put('/:id', async (req, res) => {
  const id = req.params.id;
  const status = req.body.status;

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: 'Неправильный статус' });
  }

  try {
    const result = await pool.query(
      'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Задача не найдена' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Не удалось изменить статус' });
  }
});

// Удалить задачу
router.delete('/:id', async (req, res) => {
  const id = req.params.id;

  try {
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Задача не найдена' });
    }

    res.json({ message: 'Задача удалена' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Не удалось удалить задачу' });
  }
});

module.exports = router;
