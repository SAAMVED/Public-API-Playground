import { showLoading, showError, showToast } from '../app.js';

export async function fetchDog() {
    showLoading('dog-display');
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) throw new Error('Failed to fetch dog image');
        const data = await response.json();
        
        // Extract breed from URL: https://images.dog.ceo/breeds/hound-afghan/n02088632_1079.jpg
        const urlParts = data.message.split('/');
        const breedIndex = urlParts.indexOf('breeds') + 1;
        let breed = 'Unknown Breed';
        if (breedIndex > 0 && breedIndex < urlParts.length) {
            breed = urlParts[breedIndex].split('-').reverse().join(' '); // "hound-afghan" -> "afghan hound"
        }
        
        displayDog(data.message, breed);
    } catch (err) {
        showError('dog-display', 'Could not fetch dog. Please try again.');
        console.error(err);
    }
}

function displayDog(imageUrl, breedName) {
    const container = document.getElementById('dog-display');
    container.innerHTML = `
        <div class="dog-image-container">
            <img src="${imageUrl}" alt="${breedName}" class="dog-image" id="current-dog-image">
            <div class="breed-badge">${breedName}</div>
        </div>
        <button class="btn btn-secondary" id="btn-copy-dog">
            <i class="ph ph-copy"></i> Copy Image URL
        </button>
    `;
    
    document.getElementById('btn-copy-dog').addEventListener('click', () => {
        navigator.clipboard.writeText(imageUrl).then(() => {
            showToast('Image URL copied to clipboard!');
        }).catch(() => {
            showToast('Failed to copy URL.', 'error');
        });
    });
}
