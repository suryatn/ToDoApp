/**
 * Task Manager Module
 * Handles task CRUD operations and business logic
 */

const TaskManager = {
    tasks: [],

    /**
     * Initialize task manager with saved tasks
     */
    init() {
        this.tasks = Storage.loadTasks();
        console.log(`TaskManager initialized with ${this.tasks.length} tasks`);
    },

    /**
     * Get all tasks
     * @returns {Array} Array of all tasks
     */
    getTasks() {
        return this.tasks;
    },

    /**
     * Add a new task
     * @param {string} title - The task title
     * @returns {Object} The newly created task
     */
    addTask(title) {
        if (!title || title.trim() === '') {
            console.error('Task title cannot be empty');
            return null;
        }

        const newTask = {
            id: Date.now(),
            title: title.trim(),
            completed: false
        };

        this.tasks.push(newTask);
        Storage.saveTasks(this.tasks);
        
        console.log('Task added:', newTask);
        return newTask;
    },

    /**
     * Toggle task completion status
     * @param {number} id - The task id
     * @returns {Object|null} The updated task or null if not found
     */
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        
        if (!task) {
            console.error(`Task with id ${id} not found`);
            return null;
        }

        task.completed = !task.completed;
        Storage.saveTasks(this.tasks);
        
        console.log('Task toggled:', task);
        return task;
    },

    /**
     * Delete a task
     * @param {number} id - The task id
     * @returns {boolean} Success status
     */
    deleteTask(id) {
        const initialLength = this.tasks.length;
        this.tasks = this.tasks.filter(task => task.id !== id);
        
        if (this.tasks.length === initialLength) {
            console.error(`Task with id ${id} not found`);
            return false;
        }

        Storage.saveTasks(this.tasks);
        console.log(`Task ${id} deleted`);
        return true;
    },

    /**
     * Delete all tasks
     * @returns {boolean} Success status
     */
    clearAllTasks() {
        this.tasks = [];
        Storage.saveTasks(this.tasks);
        console.log('All tasks cleared');
        return true;
    }
};
