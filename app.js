import { fetchDog } from './modules/dog-api.js';
import { fetchJoke } from './modules/joke-api.js';
import { fetchUser } from './modules/user-api.js';
import { fetchJsonData } from './modules/json-api.js';

// Global UI utilities exported for API modules
export function showLoading(containerId) {
    const el = document.getElementById(containerId);
    el.innerHTML = '<div class="loading-spinner"></div>';
}

export function showError(containerId, message) {
    const el = document.getElementById(containerId);
    el.innerHTML = `<div class="error-state"><i class="ph ph-warning-circle"></i><p>${message}</p></div>`;
}

export function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'ph-check-circle' : 'ph-x-circle';
    toast.innerHTML = `<i class="ph ${icon}"></i> <span>${message}</span>`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Bind buttons to fetch functions
    document.getElementById('btn-get-dog').addEventListener('click', () => fetchDog());
    document.getElementById('btn-get-joke').addEventListener('click', () => fetchJoke());
    document.getElementById('btn-get-user').addEventListener('click', () => fetchUser());
    document.getElementById('btn-get-json').addEventListener('click', () => fetchJsonData());
});
