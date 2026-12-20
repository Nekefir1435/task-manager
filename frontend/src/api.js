// Адрес нашего backend
const API_URL = 'http://localhost:5000';

export async function getTasks() {
  const response = await fetch(API_URL + '/tasks');
  if (!response.ok) {
    throw new Error('Ошибка при загрузке задач');
  }
  return response.json();
}

export async function createTask(title, description) {
  const response = await fetch(API_URL + '/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: title, description: description }),
  });
  if (!response.ok) {
    throw new Error('Ошибка при создании задачи');
  }
  return response.json();
}

export async function updateTaskStatus(id, status) {
  const response = await fetch(API_URL + '/tasks/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: status }),
  });
  if (!response.ok) {
    throw new Error('Ошибка при изменении статуса');
  }
  return response.json();
}

export async function deleteTask(id) {
  const response = await fetch(API_URL + '/tasks/' + id, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Ошибка при удалении задачи');
  }
  return response.json();
}
