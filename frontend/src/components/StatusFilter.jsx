// Кнопки фильтра по статусу. Рядом с каждой кнопкой показываем,
// сколько задач с таким статусом.
const filters = [
  { value: 'all', label: 'Все' },
  { value: 'new', label: 'Новые' },
  { value: 'in_progress', label: 'В работе' },
  { value: 'done', label: 'Готово' },
];

function StatusFilter({ tasks, current, onChange }) {
  // Считаем количество задач для каждой кнопки
  function countTasks(value) {
    if (value === 'all') {
      return tasks.length;
    }
    return tasks.filter((task) => task.status === value).length;
  }

  return (
    <div className="status-filter">
      {filters.map((filter) => (
        <button
          key={filter.value}
          className={current === filter.value ? 'filter-btn active' : 'filter-btn'}
          onClick={() => onChange(filter.value)}
        >
          {filter.label} ({countTasks(filter.value)})
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;
