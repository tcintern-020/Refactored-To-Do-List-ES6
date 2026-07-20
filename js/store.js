// Load state from local storage or set defaults
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Private arrow function
const saveTasks = () => localStorage.setItem('tasks', JSON.stringify(tasks));

// Exported state getters
export const getTasks = () => tasks;
export const getFilter = () => currentFilter;
export const setFilter = (filter) => { currentFilter = filter; };

// Use Spread Operator [...] to create a new array instead of mutating with push()
export const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    tasks = [...tasks, newTask];
    saveTasks();
};

// Use Spread Operator {...} to copy and overwrite specific object properties
export const toggleTask = (id) => {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
};

export const editTask = (id, newText) => {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, text: newText } : task
    );
    saveTasks();
};

export const deleteTask = (id) => {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
};