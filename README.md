# 🌤️ Real-Time Weather App

A beautiful, dynamic weather web application that provides real-time weather information with stunning visual effects that change based on weather conditions and time of day.

## ✨ Features

### 🌍 Real-Time Weather Data
- Current temperature, humidity, wind speed, and visibility
- 5-day weather forecast
- Feels like temperature
- Real-time location detection

### 🎨 Dynamic UI Effects
- **Day/Night Mode**: Automatically switches between light and dark themes based on local time
- **Weather-Based Backgrounds**: 
  - ☀️ Sunny days show bright sun with glowing effects
  - 🌙 Night time displays moon and twinkling stars
  - ☁️ Cloudy weather shows floating clouds
  - 🌧️ Rainy weather displays animated raindrops
  - ❄️ Snowy weather shows falling snowflakes
  - ⚡ Thunderstorms with dramatic effects

### 📱 Responsive Design
- Works perfectly on desktop, tablet, and mobile devices
- Smooth animations and transitions
- Modern glassmorphism design with backdrop blur effects

### 🔍 Search Functionality
- Search any city worldwide
- Real-time weather updates
- Location-based weather detection

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Internet connection
- OpenWeatherMap API key (free)

### Setup Instructions

1. **Get an API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/)
   - Sign up for a free account
   - Get your API key from the dashboard

2. **Configure the App**
   - Open `script.js`
   - Replace `'YOUR_OPENWEATHER_API_KEY'` on line 4 with your actual API key:
   ```javascript
   this.apiKey = 'your_actual_api_key_here';
   ```

3. **Run the Application**
   - Open `index.html` in your web browser
   - Or serve the files using a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

4. **Allow Location Access**
   - When prompted, allow the app to access your location for automatic weather detection
   - Or manually search for any city

## 🎯 How to Use

1. **Automatic Location Detection**
   - The app will automatically detect your location and show local weather
   - Allow location access when prompted

2. **Manual City Search**
   - Type any city name in the search box
   - Press Enter or click the search button
   - View real-time weather data for that location

3. **Weather Information Displayed**
   - Current temperature and weather description
   - Feels like temperature
   - Humidity percentage
   - Wind speed in km/h
   - Visibility in kilometers
   - 5-day forecast with daily predictions

## 🌈 Visual Effects

### Day/Night Transitions
- **Day Mode**: Bright blue gradient background with glowing sun
- **Night Mode**: Dark blue gradient with moon and stars
- Automatic switching based on sunrise/sunset times

### Weather-Specific Effects
- **Clear Sky**: Bright sun or moon with stars
- **Cloudy**: Floating cloud animations
- **Rain**: Animated raindrops falling from top to bottom
- **Snow**: Falling snowflakes with rotation
- **Thunderstorm**: Dark background with rain effects

### Interactive Elements
- Hover effects on weather detail cards
- Smooth transitions between weather states
- Loading spinner during API calls
- Responsive design for all screen sizes

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Modern styling with animations and effects
- **JavaScript (ES6+)**: Dynamic functionality and API integration
- **Font Awesome**: Weather icons
- **Google Fonts**: Poppins font family

### API Integration
- **OpenWeatherMap API**: Real-time weather data
- **Geolocation API**: Automatic location detection
- **Geocoding API**: City name to coordinates conversion

### Key Features
- Asynchronous API calls
- Error handling and user feedback
- Responsive grid layouts
- CSS animations and transitions
- Dynamic DOM manipulation

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (limited support)

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `styles.css` to customize the color scheme:

```css
/* Day mode colors */
.weather-container {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Night mode colors */
.weather-container.night-mode {
    background: linear-gradient(135deg, #0c1445 0%, #1a1a2e 50%, #16213e 100%);
}
```

### Adding New Weather Effects
To add new weather effects, modify the `updateBackgroundEffects()` method in `script.js`.

## 🐛 Troubleshooting

### Common Issues

1. **Weather data not loading**
   - Check your internet connection
   - Verify your API key is correct
   - Ensure the API key has proper permissions

2. **Location not working**
   - Allow location access in your browser
   - Check if HTTPS is required (some browsers require it for geolocation)

3. **Visual effects not showing**
   - Ensure JavaScript is enabled
   - Check browser console for errors
   - Try refreshing the page

### Error Messages
- "City not found": Try a different city name or check spelling
- "Failed to fetch weather data": Check internet connection and API key
- "Geolocation not supported": Use manual city search instead

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure all files are properly loaded
4. Verify your API key is working

---

**Enjoy your beautiful weather experience! 🌤️** 