/**
 * UI Module
 * Handles DOM manipulation and user interactions
 */

const UI = {
    taskList: null,
    completedList: null,
    taskForm: null,
    taskInput: null,
    clearAllButton: null,
    toggleCompletedButton: null,
    toggleIcon: null,
    completedSection: null,
    isCompletedVisible: true,

    /**
     * Initialize UI elements and event listeners
     */
    init() {
        this.taskList = document.getElementById('task-list');
        this.completedList = document.getElementById('completed-list');
        this.taskForm = document.getElementById('task-form');
        this.taskInput = document.getElementById('task-input');
        this.clearAllButton = document.getElementById('clear-all-button');
        this.toggleCompletedButton = document.getElementById('toggle-completed');
        this.toggleIcon = document.getElementById('toggle-icon');
        this.completedSection = document.getElementById('completed-section');
        
        this.attachEventListeners();
        console.log('UI initialized');
    },

    /**
     * Attach event listeners to form and task list
     */
    attachEventListeners() {
        // Form submit listener
        this.taskForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Event delegation for active task list
        this.taskList.addEventListener('click', (e) => {
            this.handleTaskListClick(e);
        });

        // Event delegation for completed task list
        this.completedList.addEventListener('click', (e) => {
            this.handleTaskListClick(e);
        });

        // Clear all button listener
        this.clearAllButton.addEventListener('click', () => this.handleClearAll());

        // Toggle completed section
        this.toggleCompletedButton.addEventListener('click', () => this.handleToggleCompleted());
    },

    /**
     * Handle clicks on task lists
     * @param {Event} e - The click event
     */
    handleTaskListClick(e) {
        const taskItem = e.target.closest('.task-item');
        if (!taskItem) return;
        
        const taskId = parseInt(taskItem.dataset.id);
        
        // Handle checkbox toggle
        if (e.target.classList.contains('task-checkbox')) {
            this.handleToggle(taskId);
        }
        
        // Handle delete button
        if (e.target.classList.contains('delete-button')) {
            this.handleDelete(taskId);
        }
    },

    /**
     * Handle form submission
     * @param {Event} event - The form submit event
     */
    handleFormSubmit(event) {
        event.preventDefault();
        
        const title = this.taskInput.value.trim();
        
        if (!title) {
            return;
        }
        
        TaskManager.addTask(title);
        this.taskInput.value = '';
        this.renderTasks();
    },

    /**
     * Handle checkbox toggle
     * @param {number} id - The task id
     */
    handleToggle(id) {
        TaskManager.toggleTask(id);
        this.renderTasks();
    },

    /**
     * Handle delete button click
     * @param {number} id - The task id
     */
    handleDelete(id) {
        TaskManager.deleteTask(id);
        this.renderTasks();
    },

    /**
     * Handle clear all button click
     */
    handleClearAll() {
        if (TaskManager.getTasks().length === 0) {
            return;
        }

        if (confirm('Are you sure you want to delete all tasks?')) {
            TaskManager.clearAllTasks();
            this.renderTasks();
        }
    },

    /**
     * Handle toggle completed section
     */
    handleToggleCompleted() {
        this.isCompletedVisible = !this.isCompletedVisible;
        
        if (this.isCompletedVisible) {
            this.completedList.style.display = 'flex';
            this.toggleIcon.textContent = '▼';
        } else {
            this.completedList.style.display = 'none';
            this.toggleIcon.textContent = '▶';
        }
    },

    /**
     * Render all tasks to the DOM
     */
    renderTasks() {
        const tasks = TaskManager.getTasks();
        const activeTasks = tasks.filter(task => !task.completed);
        const completedTasks = tasks.filter(task => task.completed);
        
        // Render active tasks
        if (activeTasks.length === 0) {
            this.taskList.innerHTML = '<li class="empty-state">No active tasks. Great job!</li>';
        } else {
            this.taskList.innerHTML = activeTasks.map(task => this.createTaskHTML(task)).join('');
        }

        // Render completed tasks
        if (completedTasks.length === 0) {
            this.completedSection.style.display = 'none';
        } else {
            this.completedSection.style.display = 'block';
            this.completedList.innerHTML = completedTasks.map(task => this.createTaskHTML(task)).join('');
            
            // Restore visibility state
            if (!this.isCompletedVisible) {
                this.completedList.style.display = 'none';
            }
        }

        // Show/hide clear all button
        if (tasks.length === 0) {
            this.clearAllButton.style.display = 'none';
        } else {
            this.clearAllButton.style.display = 'block';
        }
    },

    /**
     * Create HTML for a single task
     * @param {Object} task - The task object
     * @returns {string} HTML string for the task
     */
    createTaskHTML(task) {
        const completedClass = task.completed ? 'completed' : '';
        const checkedAttr = task.completed ? 'checked' : '';
        const checkboxTitle = task.completed ? 'Mark as incomplete' : 'Mark as complete';
        
        return `
            <li class="task-item ${completedClass}" data-id="${task.id}">
                <input type="checkbox" class="task-checkbox" ${checkedAttr} title="${checkboxTitle}">
                <span class="task-title">${this.escapeHtml(task.title)}</span>
                <button class="delete-button" title="Delete task">×</button>
            </li>
        `;
    },

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - The text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};
