import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskTable from './components/TaskTable';
import TaskCards from './components/TaskCards';
import StatusFilter from './components/StatusFilter';
import { getTasks, createTask, updateTaskStatus, deleteTask, exportTasksCsv } from './api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  // Какой статус сейчас выбран в фильтре ('all' — показываем все)
  const [filter, setFilter] = useState('all');
  // Вид списка: 'table' или 'cards'. Тоже запоминаем в localStorage
  const [view, setView] = useState(localStorage.getItem('view') || 'table');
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

  // Скачиваем CSV: получаем файл с сервера, создаём временную ссылку
  // и "нажимаем" на неё, чтобы браузер начал скачивание
  async function handleExport() {
    try {
      const file = await exportTasksCsv();
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'tasks.csv';
      link.click();
      URL.revokeObjectURL(url);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  function changeView(newView) {
    setView(newView);
    localStorage.setItem('view', newView);
  }

  // Задачи, которые проходят через выбранный фильтр
  const visibleTasks = filter === 'all'
    ? tasks
    : tasks.filter((task) => task.status === filter);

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

      <div className="list-header">
        <h2>Список задач</h2>
        <div className="view-switch">
          <button className="export-btn" onClick={handleExport}>
            Скачать задачи в CSV
          </button>
          <button
            className={view === 'table' ? 'active' : ''}
            onClick={() => changeView('table')}
          >
            Таблица
          </button>
          <button
            className={view === 'cards' ? 'active' : ''}
            onClick={() => changeView('cards')}
          >
            Карточки
          </button>
        </div>
      </div>

      <StatusFilter tasks={tasks} current={filter} onChange={setFilter} />

      {view === 'table' ? (
        <TaskTable
          tasks={visibleTasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      ) : (
        <TaskCards
          tasks={visibleTasks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}

      <p className="footer">
        Работа выполнена студентом группы ИСИП 24-9-2 Прохоренко Сергеем Викторовичем для компании «Е-Софт»
      </p>
    </div>
  );
}

export default App;
