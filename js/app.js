/**
 * App Module
 * Main application initialization and orchestration
 */

const App = {
    /**
     * Initialize the application
     */
    init() {
        console.log('Initializing To-Do List App...');
        
        // Initialize TaskManager (loads from storage)
        TaskManager.init();
        
        // Initialize UI (sets up event listeners)
        UI.init();
        
        // Render initial tasks
        UI.renderTasks();
        
        console.log('App ready! ✨');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
