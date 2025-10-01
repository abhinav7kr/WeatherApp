// Weather Dashboard JavaScript
class WeatherDashboard {
    constructor() {
        this.apiKey = '6192bfc6e3110bef0acf0cf08bc8cc71'; // Permanent API key
        this.unit = localStorage.getItem('weatherUnit') || 'metric';
        this.currentLocation = null;
        this.weatherData = null;
        
        this.initializeElements();
        this.bindEvents();
        this.initializeApp();
    }

    initializeElements() {
        // Main containers
        this.loadingState = document.getElementById('loadingState');
        this.errorState = document.getElementById('errorState');
        this.weatherContent = document.getElementById('weatherContent');
        
        // Location elements
        this.cityName = document.getElementById('cityName');
        this.lastUpdated = document.getElementById('lastUpdated');
        
        // Current weather elements
        this.currentTemp = document.getElementById('currentTemp');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.weatherDescription = document.getElementById('weatherDescription');
        this.visibility = document.getElementById('visibility');
        this.humidity = document.getElementById('humidity');
        this.windSpeed = document.getElementById('windSpeed');
        this.feelsLike = document.getElementById('feelsLike');
        
        // Forecast container
        this.forecastContainer = document.getElementById('forecastContainer');
        
        // Buttons and controls
        this.refreshBtn = document.getElementById('refreshBtn');
        this.retryBtn = document.getElementById('retryBtn');
        this.locationInput = document.getElementById('locationInput');
        this.searchBtn = document.getElementById('searchBtn');
        
        // Error message
        this.errorMessage = document.getElementById('errorMessage');
    }

    bindEvents() {
        this.refreshBtn.addEventListener('click', () => this.refreshWeather());
        this.retryBtn.addEventListener('click', () => this.initializeApp());
        this.searchBtn.addEventListener('click', () => this.searchLocation());
        this.locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchLocation();
            }
        });
    }

    async initializeApp() {
        this.showLoading();
        
        try {
            // Get user's location
            await this.getCurrentLocation();
            
            // Fetch weather data
            await this.fetchWeatherData();
            
            this.showWeather();
        } catch (error) {
            console.error('Error initializing app:', error);
            this.showError(error.message);
        }
    }

    async getCurrentLocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation is not supported by this browser.'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.currentLocation = {
                        lat: position.coords.latitude,
                        lon: position.coords.longitude
                    };
                    resolve(this.currentLocation);
                },
                (error) => {
                    let errorMessage = 'Unable to get your location. ';
                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            errorMessage += 'Please allow location access and try again.';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMessage += 'Location information is unavailable.';
                            break;
                        case error.TIMEOUT:
                            errorMessage += 'Location request timed out.';
                            break;
                        default:
                            errorMessage += 'An unknown error occurred.';
                            break;
                    }
                    reject(new Error(errorMessage));
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 300000 // 5 minutes
                }
            );
        });
    }

    async fetchWeatherData() {
        if (!this.currentLocation) {
            throw new Error('Location not available');
        }

        const { lat, lon } = this.currentLocation;
        const unitParam = this.unit === 'imperial' ? 'imperial' : 'metric';
        
        console.log('API Key (first 10 chars):', this.apiKey.substring(0, 10) + '...');
        console.log('Location:', { lat, lon });
        console.log('Units:', unitParam);
        
        // Fetch current weather and 5-day forecast
        const [currentWeatherResponse, forecastResponse] = await Promise.all([
            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=${unitParam}`),
            fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=${unitParam}`)
        ]);

        console.log('Current weather response status:', currentWeatherResponse.status);
        console.log('Forecast response status:', forecastResponse.status);

        if (!currentWeatherResponse.ok || !forecastResponse.ok) {
            const errorData = await currentWeatherResponse.json().catch(() => ({}));
            console.log('Error data:', errorData);
            
            if (errorData.cod === 401) {
                throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
            } else if (errorData.cod === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            } else {
                throw new Error(`Failed to fetch weather data. Status: ${currentWeatherResponse.status}. Please try again.`);
            }
        }

        const currentWeather = await currentWeatherResponse.json();
        const forecast = await forecastResponse.json();

        this.weatherData = {
            current: currentWeather,
            forecast: forecast
        };
    }

    showLoading() {
        this.loadingState.classList.remove('hidden');
        this.errorState.classList.add('hidden');
        this.weatherContent.classList.add('hidden');
    }

    showError(message) {
        this.errorMessage.textContent = message;
        this.loadingState.classList.add('hidden');
        this.errorState.classList.remove('hidden');
        this.weatherContent.classList.add('hidden');
    }

    showWeather() {
        this.loadingState.classList.add('hidden');
        this.errorState.classList.add('hidden');
        this.weatherContent.classList.remove('hidden');
        
        this.updateWeatherDisplay();
    }

    updateWeatherDisplay() {
        if (!this.weatherData) return;

        const { current, forecast } = this.weatherData;
        
        // Update location
        this.cityName.textContent = `${current.name}, ${current.sys.country}`;
        this.lastUpdated.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
        
        // Update current weather
        this.currentTemp.textContent = Math.round(current.main.temp);
        this.weatherIcon.className = this.getWeatherIcon(current.weather[0].icon);
        this.weatherDescription.textContent = current.weather[0].description;
        
        // Update weather stats
        this.visibility.textContent = `${(current.visibility / 1000).toFixed(1)} km`;
        this.humidity.textContent = `${current.main.humidity}%`;
        this.windSpeed.textContent = `${current.wind.speed} m/s`;
        this.feelsLike.textContent = `${Math.round(current.main.feels_like)}°C`;
        
        // Update forecast
        this.updateForecast(forecast);
    }

    updateForecast(forecastData) {
        this.forecastContainer.innerHTML = '';
        
        // Get daily forecasts (every 24 hours)
        const dailyForecasts = this.getDailyForecasts(forecastData.list);
        
        dailyForecasts.forEach(forecast => {
            const forecastItem = document.createElement('div');
            forecastItem.className = 'forecast-item';
            
            const date = new Date(forecast.dt * 1000);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            
            forecastItem.innerHTML = `
                <div class="forecast-date">${dayName}, ${dateStr}</div>
                <div class="forecast-icon">
                    <i class="${this.getWeatherIcon(forecast.weather[0].icon)}"></i>
                </div>
                <div class="forecast-temp">${Math.round(forecast.main.temp)}°C</div>
                <div class="forecast-desc">${forecast.weather[0].description}</div>
            `;
            
            this.forecastContainer.appendChild(forecastItem);
        });
    }

    getDailyForecasts(forecastList) {
        const dailyForecasts = [];
        const processedDates = new Set();
        
        forecastList.forEach(forecast => {
            const date = new Date(forecast.dt * 1000).toDateString();
            if (!processedDates.has(date) && dailyForecasts.length < 5) {
                processedDates.add(date);
                dailyForecasts.push(forecast);
            }
        });
        
        return dailyForecasts;
    }

    getWeatherIcon(iconCode) {
        const iconMap = {
            '01d': 'fas fa-sun',
            '01n': 'fas fa-moon',
            '02d': 'fas fa-cloud-sun',
            '02n': 'fas fa-cloud-moon',
            '03d': 'fas fa-cloud',
            '03n': 'fas fa-cloud',
            '04d': 'fas fa-cloud',
            '04n': 'fas fa-cloud',
            '09d': 'fas fa-cloud-rain',
            '09n': 'fas fa-cloud-rain',
            '10d': 'fas fa-cloud-sun-rain',
            '10n': 'fas fa-cloud-moon-rain',
            '11d': 'fas fa-bolt',
            '11n': 'fas fa-bolt',
            '13d': 'fas fa-snowflake',
            '13n': 'fas fa-snowflake',
            '50d': 'fas fa-smog',
            '50n': 'fas fa-smog'
        };
        
        return iconMap[iconCode] || 'fas fa-sun';
    }

    async refreshWeather() {
        this.refreshBtn.querySelector('i').classList.add('fa-spin');
        
        try {
            await this.fetchWeatherData();
            this.updateWeatherDisplay();
        } catch (error) {
            console.error('Error refreshing weather:', error);
            this.showError(error.message);
        } finally {
            this.refreshBtn.querySelector('i').classList.remove('fa-spin');
        }
    }

    async searchLocation() {
        const location = this.locationInput.value.trim();
        if (!location) {
            this.showError('Please enter a city or location name.');
            return;
        }

        this.showLoading();
        
        try {
            // First, get coordinates for the location
            const geocodeResponse = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(location)}&limit=1&appid=${this.apiKey}`);
            
            if (!geocodeResponse.ok) {
                throw new Error('Failed to find location. Please check the spelling and try again.');
            }
            
            const geocodeData = await geocodeResponse.json();
            
            if (!geocodeData || geocodeData.length === 0) {
                throw new Error('Location not found. Please check the spelling and try again.');
            }
            
            // Set the location coordinates
            this.currentLocation = {
                lat: geocodeData[0].lat,
                lon: geocodeData[0].lon
            };
            
            // Fetch weather data for the new location
            await this.fetchWeatherData();
            this.showWeather();
            
            // Clear the search input
            this.locationInput.value = '';
            
        } catch (error) {
            console.error('Error searching location:', error);
            this.showError(error.message);
        }
    }
}

// Initialize the weather dashboard when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WeatherDashboard();
});

// Add some utility functions for better user experience
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scrolling for better UX
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'r' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            const refreshBtn = document.getElementById('refreshBtn');
            if (refreshBtn) refreshBtn.click();
        }
    });
    
    // Add service worker registration for offline capability (optional)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            // Service worker registration failed, but that's okay
        });
    }
});
