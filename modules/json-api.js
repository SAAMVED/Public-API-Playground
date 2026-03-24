import { showLoading, showError } from '../app.js';

export async function fetchJsonData() {
    showLoading('json-display');
    const resource = document.getElementById('json-resource-select').value;
    try {
        // Fetch up to 5 items to keep UI clean
        const response = await fetch(`https://jsonplaceholder.typicode.com/${resource}?_limit=5`);
        if (!response.ok) throw new Error(`Failed to fetch ${resource}`);
        const data = await response.json();
        displayJsonData(data, resource);
    } catch (err) {
        showError('json-display', `Could not fetch ${resource}. Please try again.`);
        console.error(err);
    }
}

function displayJsonData(data, resource) {
    const container = document.getElementById('json-display');
    
    let html = '<div class="json-content">';
    data.forEach(item => {
        let title = item.title || item.name || `Item #${item.id}`;
        let body = item.body || item.email || (item.url ? `<a href="${item.url}" target="_blank" style="color:var(--accent-1); text-decoration: none;">View Image Output <i class="ph ph-arrow-square-out"></i></a>` : JSON.stringify(item));
        
        // Truncate long bodies for posts/comments
        if (typeof body === 'string' && body.length > 60 && !item.url) {
            body = body.substring(0, 60) + '...';
        }

        html += `
            <div class="json-item">
                <div class="json-item-title">${title}</div>
                <div class="json-item-body">${body}</div>
            </div>
        `;
    });
    html += '</div>';
    
    container.innerHTML = html;
}
