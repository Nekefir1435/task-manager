import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskTable from './components/TaskTable';
import { getTasks, createTask, updateTaskStatus, deleteTask } from './api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  // Тему запоминаем в localStorage, чтобы она не сбрасывалась после обновления страницы
  const [darkTheme, setDarkTheme] = useState(localStorage.getItem('theme') === 'dark');

  // Загружаем задачи при открытии страницы
  useEffect(() => {
    loadTasks();
  }, []);

  // Когда меняется тема, добавляем или убираем класс dark у body
  useEffect(() => {
    if (darkTheme) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkTheme]);

  async function loadTasks() {
    try {
      const data = await getTasks();
      setTasks(data);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAdd(title, description) {
    try {
      await createTask(title, description);
      loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await updateTaskStatus(id, status);
      loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Удалить задачу?')) {
      return;
    }

    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Task Manager</h1>
        <button className="theme-btn" onClick={() => setDarkTheme(!darkTheme)}>
          {darkTheme ? 'Светлая тема' : 'Тёмная тема'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      <TaskForm onAdd={handleAdd} />

      <h2>Список задач</h2>
      <TaskTable
        tasks={tasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />

      <p className="footer">
        Работа выполнена студентом группы ИСИП 24-9-2 Прохоренко Сергеем Викторовичем для компании «Е-Софт»
      </p>
    </div>
  );
}

export default App;
