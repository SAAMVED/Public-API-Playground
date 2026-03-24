import { showLoading, showError } from '../app.js';

export async function fetchUser() {
    showLoading('user-display');
    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) throw new Error('Failed to fetch user');
        const data = await response.json();
        const user = data.results[0];
        displayUser(user);
    } catch (err) {
        showError('user-display', 'Could not fetch user profile. Please try again.');
        console.error(err);
    }
}

function displayUser(user) {
    const container = document.getElementById('user-display');
    const name = `${user.name.first} ${user.name.last}`;
    const img = user.picture.large;
    const email = user.email;
    const country = user.location.country;
    const age = user.dob.age;
    
    container.innerHTML = `
        <div class="user-profile">
            <img src="${img}" alt="${name}" class="user-avatar">
            <div class="user-name">${name}</div>
            <div class="user-detail">
                <i class="ph ph-envelope"></i> ${email}
            </div>
            <div class="user-detail">
                <i class="ph ph-map-pin"></i> ${country}
            </div>
            <div class="user-detail">
                <i class="ph ph-calendar-blank"></i> Age: ${age}
            </div>
        </div>
    `;
    
    const mainBtn = document.getElementById('btn-get-user');
    mainBtn.innerHTML = '<i class="ph ph-user-plus"></i> Next User';
}
