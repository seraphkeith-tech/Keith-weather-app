// --- 1. YOUR PERSONALIZED API KEY ---
// Paste the API key you generated from OpenWeatherMap right here inside the quotes!
const API_KEY = 'PASTE_YOUR_PERSONALIZED_API_KEY_HERE';

// The base URL for the OpenWeatherMap API
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// --- 2. SELECT DOM ELEMENTS ---
// These variables connect to the HTML elements so we can update them
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherInfo = document.getElementById('weather-info');
const errorMessage = document.getElementById('error-message');

// Elements that will display the actual weather data
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const weatherIcon = document.getElementById('weather-icon');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');

// --- 3. EVENT LISTENERS ---
// Listen for a mouse click on the "Search" button
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim(); // Get what the user typed
    if (city) {
        fetchWeather(city); // Run the API function
    }
});

// Listen for the user pressing the "Enter" key on their keyboard
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        }
    }
});

// --- 4. FETCH WEATHER DATA FROM API ---
async function fetchWeather(city) {
    // Combine the Base URL, City Name, API Key, and set units to Metric (Celsius)
    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        // Send the request to OpenWeatherMap
        const response = await fetch(url);

        // If the city typed doesn't exist, or if your API key hasn't activated yet, throw an error
        if (!response.ok) {
            throw new Error('City not found or Invalid API Key');
        }

        // Convert the API response into a readable JSON object
        const data = await response.json();
       
        // Send that data to our display function
        displayWeather(data);

    } catch (error) {
        // If anything fails, trigger the error message on the screen
        console.error("Error fetching weather:", error);
        showError();
    }
}

// --- 5. UPDATE THE USER INTERFACE ---
function displayWeather(data) {
    // Hide the error message and show the weather widget
    errorMessage.classList.add('hidden');
    weatherInfo.classList.remove('hidden');

    // Extract specific data points from the JSON response
    const name = data.name;
    const temp = Math.round(data.main.temp); // Round temperature to a whole number
    const desc = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    const hum = data.main.humidity;
    const wind = data.wind.speed; // Default is meters per second

    // Push the extracted data into the HTML elements
    cityName.textContent = name;
    temperature.textContent = `${temp}°C`;
    description.textContent = desc;
    humidity.textContent = `${hum}%`;
   
    // Convert wind speed from meters/second to kilometers/hour
    const windKmh = Math.round(wind * 3.6);
    windSpeed.textContent = `${windKmh} km/h`;

    // Fetch the correct weather icon directly from OpenWeatherMap's image servers
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

// --- 6. ERROR HANDLING ---
function showError() {
    // Hide the weather info and reveal the red error box
    weatherInfo.classList.add('hidden');
    errorMessage.classList.remove('hidden');
} 
