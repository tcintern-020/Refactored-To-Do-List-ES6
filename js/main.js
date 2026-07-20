import { addTask, toggleTask, deleteTask, editTask, setFilter } from './store.js';
import { renderTasks } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addBtn = document.getElementById('add-btn');
    const taskList = document.getElementById('task-list');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Arrow Function
    const handleAddTask = () => {
        const text = taskInput.value.trim();
        if (!text) return;

        addTask(text);
        taskInput.value = '';
        renderTasks();
    };

    addBtn.addEventListener('click', handleAddTask);

    taskInput.addEventListener('keypress', (e) => {
        // Destructuring the event object
        const { key } = e;
        if (key === 'Enter') handleAddTask();
    });

    taskList.addEventListener('click', (e) => {
        // Destructuring the event object
        const { target } = e;
        
        if (target.classList.contains('checkbox') || target.classList.contains('checkmark')) {
            const id = Number(target.dataset.id);
            if (!id) return;
            toggleTask(id);
            renderTasks();
            return;
        }

        const editBtn = target.closest('.edit-btn');
        if (editBtn) {
            const id = Number(editBtn.dataset.id);
            // Grab the current text directly from the DOM for the prompt
            const currentText = editBtn.closest('li').querySelector('.task-text').textContent;
            const newText = prompt('Edit your task:', currentText);

            if (newText !== null && newText.trim() !== '') {
                editTask(id, newText.trim());
                renderTasks();
            }
            return;
        }

        const deleteBtn = target.closest('.delete-btn');
        if (deleteBtn) {
            const id = Number(deleteBtn.dataset.id);
            deleteTask(id);
            renderTasks();
            return;
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const { target } = e; // Destructuring event
            
            filterBtns.forEach(b => b.classList.remove('active'));
            target.classList.add('active');

            setFilter(target.dataset.filter);
            renderTasks();
        });
    });

    // Initial Render
    renderTasks();
});