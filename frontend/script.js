document.addEventListener('DOMContentLoaded', () => {
    const promptInput = document.getElementById('prompt-input');
    const generateBtn = document.getElementById('generate-btn');
    const loadingIndicator = document.getElementById('loading-indicator');
    const errorMessage = document.getElementById('error-message');
    const itineraryResult = document.getElementById('itinerary-result');

    // The backend API endpoint. 
    // Make sure the backend server is running.
    const API_URL = 'http://127.0.0.1:8000/api/generate-itinerary';

    generateBtn.addEventListener('click', async () => {
        const prompt = promptInput.value.trim();

        if (!prompt) {
            showError('Please enter a description for your trip.');
            return;
        }

        // --- Reset UI states ---
        showLoading(true);
        hideError();
        itineraryResult.innerHTML = '';

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt: prompt }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || `HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();
            renderItinerary(data);

        } catch (error) {
            console.error('Error:', error);
            showError(error.message || 'An unexpected error occurred. Please try again.');
        } finally {
            showLoading(false);
        }
    });

    function showLoading(isLoading) {
        generateBtn.disabled = isLoading;
        loadingIndicator.classList.toggle('hidden', !isLoading);
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }

    function hideError() {
        errorMessage.classList.add('hidden');
    }

    function renderItinerary(data) {
        if (!data || !data.days || data.days.length === 0) {
            showError('The generated itinerary was empty. Please try a different prompt.');
            return;
        }

        // --- Create Title ---
        const titleElement = document.createElement('h2');
        titleElement.className = 'itinerary-title';
        titleElement.textContent = data.title;
        itineraryResult.appendChild(titleElement);

        // --- Create Day Cards ---
        data.days.forEach(day => {
            const dayCard = document.createElement('div');
            dayCard.className = 'day-card';

            const dayHeader = document.createElement('div');
            dayHeader.className = 'day-header';
            dayHeader.innerHTML = `
                <h3>Day ${day.day}</h3>
                <p>${day.theme}</p>
            `;
            dayCard.appendChild(dayHeader);

            const activityList = document.createElement('ul');
            activityList.className = 'activity-list';

            day.activities.forEach(activity => {
                const activityItem = document.createElement('li');
                activityItem.className = 'activity-item';
                activityItem.innerHTML = `
                    <div class="activity-time">${activity.time}</div>
                    <div class="activity-details">
                        <p class="activity-name">
                            ${activity.name}
                            <span class="activity-type">${activity.type}</span>
                        </p>
                        <p class="activity-description">${activity.description}</p>
                    </div>
                `;
                activityList.appendChild(activityItem);
            });

            dayCard.appendChild(activityList);
            itineraryResult.appendChild(dayCard);
        });
    }
});
