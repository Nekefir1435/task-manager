// Задачи в виде карточек. Цвет полоски слева зависит от статуса
// (класс status-new, status-in_progress или status-done).
function TaskCards({ tasks, onStatusChange, onDelete }) {
  if (tasks.length === 0) {
    return <p>Задач нет</p>;
  }

  return (
    <div className="task-cards">
      {tasks.map((task) => (
        <div key={task.id} className={'task-card status-' + task.status}>
          <div className="card-top">
            <span className="card-id">#{task.id}</span>
            <span className="card-date">
              {new Date(task.created_at).toLocaleString()}
            </span>
          </div>

          <h3>{task.title}</h3>
          <p className="card-description">{task.description || 'Без описания'}</p>

          <div className="card-bottom">
            <select
              value={task.status}
              onChange={(e) => onStatusChange(task.id, e.target.value)}
            >
              <option value="new">Новая</option>
              <option value="in_progress">В работе</option>
              <option value="done">Готово</option>
            </select>
            <button className="delete-btn" onClick={() => onDelete(task.id)}>
              Удалить
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskCards;
