// frontend/js/config.js
// API Base URL - Automatically detects local vs production
// 127.0.0.1 counts as local too (VS Code Live Server opens it), so a local page never talks to production.
window.API_BASE_URL = (typeof window !== 'undefined' && ['localhost', '127.0.0.1'].includes(window.location.hostname))
    ? 'http://localhost:5001/api' 
    : 'https://quiz-app-0flj.onrender.com/api';

var API_BASE_URL = window.API_BASE_URL; // For backward compatibility with inline scripts that expect it as a global var.
