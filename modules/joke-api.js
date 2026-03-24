import { showLoading, showError } from '../app.js';

export async function fetchJoke() {
    showLoading('joke-display');
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        if (!response.ok) throw new Error('Failed to fetch joke');
        const data = await response.json();
        displayJoke(data.setup, data.punchline);
    } catch (err) {
        showError('joke-display', 'Could not fetch a joke. Please try again.');
        console.error(err);
    }
}

function displayJoke(setup, punchline) {
    const container = document.getElementById('joke-display');
    container.innerHTML = `
        <div class="joke-content">
            <p class="joke-setup">${setup}</p>
            <p class="joke-punchline">${punchline}</p>
        </div>
    `;
    // Transform "Get Joke" button to "Next Joke" for UX
    const mainBtn = document.getElementById('btn-get-joke');
    mainBtn.innerHTML = '<i class="ph ph-sparkle"></i> Next Joke';
}
