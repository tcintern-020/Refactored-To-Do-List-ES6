import { getTasks, getFilter } from './store.js';

// Cache DOM elements
const elements = {
    taskList: document.getElementById('task-list'),
    totalVal: document.getElementById('total-val'),
    completedVal: document.getElementById('completed-val'),
    pendingVal: document.getElementById('pending-val'),
    progressBar: document.getElementById('progress-bar'),
    progressText: document.getElementById('progress-text')
};

export const updateStats = () => {
    const tasks = getTasks();
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    // Object Destructuring for cleaner code
    const { totalVal, completedVal, pendingVal, progressBar, progressText } = elements;

    totalVal.textContent = total;
    completedVal.textContent = completed;
    pendingVal.textContent = pending;

    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    // Template Literals
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% completed`;
};

export const renderTasks = () => {
    const tasks = getTasks();
    const filter = getFilter();
    const { taskList } = elements; // Destructuring

    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (filter === 'pending') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        let message = "Complete some tasks to see them here. Keep going! 💪";
        let icon = "🎉";
        let title = "No completed tasks";

        if (filter === 'all') {
            title = "No tasks yet";
            message = "Add some tasks above to get started!";
            icon = "📝";
        } else if (filter === 'pending') {
            title = "No pending tasks";
            message = "You're all caught up! Great job! ✨";
            icon = "✅";
        }

        taskList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">${icon}</div>
                <h3>${title}</h3>
                <p>${message}</p>
            </div>
        `;
    } else {
        filteredTasks.forEach(task => {
            // Object Destructuring extracting properties from the task object
            const { id, text, completed } = task;

            const li = document.createElement('li');
            if (completed) li.classList.add('completed');

            // Template Literals using the destructured variables
            li.innerHTML = `
                <div class="task-content">
                    <label class="checkbox-wrapper">
                        <input type="checkbox" class="checkbox" ${completed ? 'checked' : ''} data-id="${id}">
                        <span class="checkmark" data-id="${id}"></span>
                    </label>
                    <span class="task-text">${text}</span>
                </div>
                <div class="task-actions">
                    <button class="icon-btn edit-btn" data-id="${id}"><i class="fa-solid fa-pen"></i></button>
                    <button class="icon-btn delete-btn" data-id="${id}"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }

    updateStats();
};