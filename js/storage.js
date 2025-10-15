/**
 * Storage Module
 * Handles localStorage operations for task persistence
 */

const Storage = {
    STORAGE_KEY: 'todoApp_tasks',

    /**
     * Load tasks from localStorage
     * @returns {Array} Array of task objects
     */
    loadTasks() {
        try {
            const tasksJSON = localStorage.getItem(this.STORAGE_KEY);
            if (tasksJSON === null) {
                return [];
            }
            return JSON.parse(tasksJSON);
        } catch (error) {
            console.error('Error loading tasks from localStorage:', error);
            return [];
        }
    },

    /**
     * Save tasks to localStorage
     * @param {Array} tasks - Array of task objects to save
     * @returns {boolean} Success status
     */
    saveTasks(tasks) {
        try {
            const tasksJSON = JSON.stringify(tasks);
            localStorage.setItem(this.STORAGE_KEY, tasksJSON);
            return true;
        } catch (error) {
            console.error('Error saving tasks to localStorage:', error);
            return false;
        }
    }
};
