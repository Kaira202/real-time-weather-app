// Weather App JavaScript
class WeatherApp {
    constructor() {
        this.apiKey = 'ecbcaac6875f068a566995159c58c0ac'; // Replace with your API key
        this.currentWeather = null;
        this.forecast = null;
        this.currentLocation = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.getCurrentLocation();
        this.updateDateTime();
        setInterval(() => this.updateDateTime(), 1000);
    }

    setupEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const cityInput = document.getElementById('cityInput');

        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                this.getWeatherByCity(city);
            }
        });

        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const city = cityInput.value.trim();
                if (city) {
                    this.getWeatherByCity(city);
                }
            }
        });
    }

    async getCurrentLocation() {
        try {
            const position = await this.getGeolocation();
            const { latitude, longitude } = position.coords;
            this.currentLocation = { lat: latitude, lon: longitude };
            await this.getWeatherData();
        } catch (error) {
            console.error('Error getting location:', error);
            // Default to a major city if geolocation fails
            this.getWeatherByCity('London');
        }
    }

    getGeolocation() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation not supported'));
                return;
            }
            navigator.geolocation.getCurrentPosition(resolve, reject);
        });
    }

    async getWeatherByCity(city) {
        try {
            this.showLoading(true);
            
            // Get coordinates for the city
            const coordsResponse = await fetch(
                `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${this.apiKey}`
            );
            const coordsData = await coordsResponse.json();
            
            if (coordsData.length === 0) {
                throw new Error('City not found');
            }

            const { lat, lon } = coordsData[0];
            this.currentLocation = { lat, lon };
            
            await this.getWeatherData();
        } catch (error) {
            console.error('Error fetching weather:', error);
            this.showError('City not found. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    async getWeatherData() {
        try {
            const { lat, lon } = this.currentLocation;
            
            // Get current weather
            const currentResponse = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}`
            );
            this.currentWeather = await currentResponse.json();

            // Get 5-day forecast
            const forecastResponse = await fetch(
                `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}`
            );
            const forecastData = await forecastResponse.json();
            this.forecast = this.processForecastData(forecastData);

            this.updateUI();
            this.updateBackgroundEffects();
        } catch (error) {
            console.error('Error fetching weather data:', error);
            this.showError('Failed to fetch weather data. Please try again.');
        }
    }

    processForecastData(forecastData) {
        const dailyForecasts = [];
        const seenDates = new Set();

        forecastData.list.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dateStr = date.toDateString();
            
            if (!seenDates.has(dateStr) && dailyForecasts.length < 5) {
                seenDates.add(dateStr);
                dailyForecasts.push({
                    date: date,
                    temp: Math.round(item.main.temp),
                    description: item.weather[0].description,
                    icon: item.weather[0].icon,
                    humidity: item.main.humidity,
                    windSpeed: Math.round(item.wind.speed * 3.6) // Convert m/s to km/h
                });
            }
        });

        return dailyForecasts;
    }

    updateUI() {
        if (!this.currentWeather) return;

        const weather = this.currentWeather;
        
        // Update main weather display
        document.getElementById('temperature').textContent = Math.round(weather.main.temp);
        document.getElementById('weatherDescription').textContent = weather.weather[0].description;
        document.getElementById('weatherIcon').className = this.getWeatherIcon(weather.weather[0].icon);
        
        // Update location
        document.getElementById('currentLocation').textContent = `${weather.name}, ${weather.sys.country}`;
        
        // Update weather details
        document.getElementById('feelsLike').textContent = `${Math.round(weather.main.feels_like)}°C`;
        document.getElementById('humidity').textContent = `${weather.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `${Math.round(weather.wind.speed * 3.6)} km/h`;
        document.getElementById('visibility').textContent = `${(weather.visibility / 1000).toFixed(1)} km`;
        
        // Update forecast
        this.updateForecast();
    }

    updateForecast() {
        if (!this.forecast) return;

        const forecastContainer = document.getElementById('forecastContainer');
        forecastContainer.innerHTML = '';

        this.forecast.forEach(day => {
            const forecastCard = document.createElement('div');
            forecastCard.className = 'forecast-card';
            
            const dateStr = day.date.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
            });

            forecastCard.innerHTML = `
                <div class="forecast-date">${dateStr}</div>
                <div class="forecast-icon">
                    <i class="${this.getWeatherIcon(day.icon)}"></i>
                </div>
                <div class="forecast-temp">${day.temp}°C</div>
                <div class="forecast-desc">${day.description}</div>
            `;
            
            forecastContainer.appendChild(forecastCard);
        });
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

    updateBackgroundEffects() {
        if (!this.currentWeather) return;

        const weather = this.currentWeather;
        const weatherId = weather.weather[0].id;
        const isNight = this.isNightTime();
        const container = document.querySelector('.weather-container');
        
        // Reset all classes
        container.className = 'weather-container';
        
        // Apply weather-specific classes
        if (weatherId >= 200 && weatherId < 300) {
            // Thunderstorm
            container.classList.add('rain-mode');
        } else if (weatherId >= 300 && weatherId < 400) {
            // Drizzle
            container.classList.add('rain-mode');
        } else if (weatherId >= 500 && weatherId < 600) {
            // Rain
            container.classList.add('rain-mode');
        } else if (weatherId >= 600 && weatherId < 700) {
            // Snow
            container.classList.add('snow-mode');
        } else if (weatherId >= 700 && weatherId < 800) {
            // Atmosphere (fog, mist, etc.)
            container.classList.add('cloudy-mode');
        } else if (weatherId === 800) {
            // Clear
            if (isNight) {
                container.classList.add('night-mode');
            }
        } else if (weatherId > 800) {
            // Clouds
            container.classList.add('cloudy-mode');
        }

        // Update background elements
        this.updateBackgroundElements(isNight, weatherId);
    }

    updateBackgroundElements(isNight, weatherId) {
        const sun = document.querySelector('.sun');
        const moon = document.querySelector('.moon');
        const stars = document.querySelector('.stars');
        const clouds = document.querySelector('.clouds');
        const rain = document.querySelector('.rain');
        const snow = document.querySelector('.snow');

        // Reset all elements
        sun.classList.remove('active');
        moon.classList.remove('active');
        stars.classList.remove('active');
        clouds.classList.remove('active');
        rain.classList.remove('active');
        snow.classList.remove('active');

        // Clear existing rain/snow drops
        rain.innerHTML = '';
        snow.innerHTML = '';

        // Show appropriate elements based on weather and time
        if (isNight) {
            moon.classList.add('active');
            stars.classList.add('active');
        } else {
            sun.classList.add('active');
        }

        // Add clouds for cloudy weather
        if (weatherId >= 801) {
            clouds.classList.add('active');
            this.createClouds();
        }

        // Add rain for rainy weather
        if (weatherId >= 200 && weatherId < 600) {
            rain.classList.add('active');
            this.createRain();
        }

        // Add snow for snowy weather
        if (weatherId >= 600 && weatherId < 700) {
            snow.classList.add('active');
            this.createSnow();
        }
    }

    createClouds() {
        const cloudsContainer = document.querySelector('.clouds');
        cloudsContainer.innerHTML = '';
        
        for (let i = 0; i < 3; i++) {
            const cloud = document.createElement('div');
            cloud.className = 'cloud';
            cloud.style.animationDelay = `${i * 5}s`;
            cloudsContainer.appendChild(cloud);
        }
    }

    createRain() {
        const rainContainer = document.querySelector('.rain');
        
        for (let i = 0; i < 50; i++) {
            const raindrop = document.createElement('div');
            raindrop.className = 'raindrop';
            raindrop.style.left = `${Math.random() * 100}%`;
            raindrop.style.animationDelay = `${Math.random() * 2}s`;
            raindrop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
            rainContainer.appendChild(raindrop);
        }
    }

    createSnow() {
        const snowContainer = document.querySelector('.snow');
        
        for (let i = 0; i < 30; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = '❄';
            snowflake.style.left = `${Math.random() * 100}%`;
            snowflake.style.animationDelay = `${Math.random() * 3}s`;
            snowflake.style.animationDuration = `${2 + Math.random() * 2}s`;
            snowContainer.appendChild(snowflake);
        }
    }

    isNightTime() {
        if (!this.currentWeather) return false;
        
        const now = new Date();
        const sunrise = new Date(this.currentWeather.sys.sunrise * 1000);
        const sunset = new Date(this.currentWeather.sys.sunset * 1000);
        
        return now < sunrise || now > sunset;
    }

    updateDateTime() {
        const now = new Date();
        const dateTimeStr = now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        document.getElementById('dateTime').textContent = dateTimeStr;
    }

    showLoading(show) {
        const spinner = document.getElementById('loadingSpinner');
        if (show) {
            spinner.classList.add('active');
        } else {
            spinner.classList.remove('active');
        }
    }

    showError(message) {
        // You can implement a more sophisticated error display
        alert(message);
    }
}

// Initialize the weather app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects for weather cards
    const detailCards = document.querySelectorAll('.detail-card');
    detailCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effect for search button
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', () => {
        searchBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            searchBtn.style.transform = 'scale(1)';
        }, 150);
    });
}); 