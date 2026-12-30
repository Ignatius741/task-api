// Business logic, kept separate from HTTP handling
function validateTitle(title) {
  if (typeof title !== 'string' || title.trim() === '') {
    return 'title is required';
  }
  if (title.trim().length > 100) return 'title must be 100 characters or fewer';
  return null;
}

function createStore() {
  const tasks = [];
  let nextId = 1;
  return {
    list: () => tasks,
    add(title) {
      const task = { id: nextId++, title: title.trim(), done: false };
      tasks.push(task);
      return task;
    },
  };
}

module.exports = { validateTitle, createStore };
