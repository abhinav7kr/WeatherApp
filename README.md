# 🌤️ Dynamic Weather Dashboard

A modern, responsive weather dashboard that provides real-time weather information based on your location. Built with HTML, CSS, and JavaScript, featuring the OpenWeatherMap API and Geolocation API.

## ✨ Features

- **Real-time Weather Data**: Current temperature, conditions, humidity, wind speed, and visibility
- **5-Day Forecast**: Extended weather predictions with daily summaries
- **Location-based**: Automatically detects your location using the Geolocation API
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful glassmorphism design with smooth animations
- **Unit Conversion**: Switch between Celsius and Fahrenheit
- **Error Handling**: Graceful error handling with user-friendly messages
- **Offline Support**: Basic offline functionality with service worker
- **Settings Panel**: Easy API key management and unit preferences

## 🚀 Quick Start

### Prerequisites

- A modern web browser with JavaScript enabled
- An OpenWeatherMap API key (free tier available)

### Getting Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to the API keys section
4. Copy your API key

### Installation

1. **Clone or download** this repository to your local machine
2. **Open** the `index.html` file in your web browser
3. **Click the settings button** (gear icon) in the top-right corner
4. **Enter your OpenWeatherMap API key** in the settings panel
5. **Allow location access** when prompted by your browser
6. **Enjoy** your personalized weather dashboard!

## 📁 Project Structure

```
weather-dashboard/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## 🛠️ Technical Details

### APIs Used

- **OpenWeatherMap API**: For weather data fetching
  - Current weather endpoint
  - 5-day forecast endpoint
- **Geolocation API**: For automatic location detection

### Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

### Features Implementation

#### Geolocation Integration
```javascript
navigator.geolocation.getCurrentPosition(
    (position) => {
        // Success callback
    },
    (error) => {
        // Error handling
    }
);
```

#### Weather Data Fetching
```javascript
const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${unit}`
);
```

#### Responsive Design
- CSS Grid and Flexbox for layout
- Media queries for mobile optimization
- Glassmorphism design with backdrop filters

## 🎨 Customization

### Changing the Theme

Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #ffd700;
}
```

### Adding New Weather Metrics

1. Add HTML elements in `index.html`
2. Update the `updateWeatherDisplay()` method in `script.js`
3. Style the new elements in `styles.css`

### Modifying the Forecast Period

Change the forecast days by modifying the `getDailyForecasts()` method:

```javascript
// Change from 5 days to 7 days
if (!processedDates.has(date) && dailyForecasts.length < 7) {
    // ...
}
```

## 🔧 Configuration

### API Key Management

The application stores your API key in localStorage for convenience. You can:

- Set it through the settings panel
- Clear it by clearing your browser's localStorage
- Change it anytime through the settings

### Unit Preferences

Supported units:
- **Metric**: Celsius, meters/second, kilometers
- **Imperial**: Fahrenheit, miles/hour, miles

## 🐛 Troubleshooting

### Common Issues

1. **"Please set your OpenWeatherMap API key"**
   - Solution: Click the settings button and enter your API key

2. **"Unable to get your location"**
   - Solution: Allow location access in your browser settings
   - Alternative: Some browsers require HTTPS for geolocation

3. **"Invalid API key"**
   - Solution: Verify your API key is correct and active
   - Check if you've exceeded the free tier limits

4. **Weather data not loading**
   - Solution: Check your internet connection
   - Verify your API key has the correct permissions

### Browser Console Errors

If you encounter issues, check the browser console (F12) for error messages. Common errors include:

- CORS issues (resolved by using HTTPS)
- API rate limiting (wait and try again)
- Network connectivity issues

## 📱 Mobile Usage

The dashboard is fully responsive and works great on mobile devices:

- Touch-friendly interface
- Optimized for small screens
- Swipe gestures supported
- Fast loading on mobile networks

## 🔒 Privacy & Security

- **Location Data**: Only used to fetch weather data, not stored
- **API Key**: Stored locally in your browser
- **No Tracking**: No analytics or tracking scripts
- **HTTPS Recommended**: For production use, serve over HTTPS

## 🚀 Deployment

### Local Development

Simply open `index.html` in your browser for local development.

### Web Hosting

For production deployment:

1. Upload all files to your web server
2. Ensure HTTPS is enabled (required for geolocation)
3. Test the application thoroughly
4. Consider adding a service worker for offline functionality

### GitHub Pages

You can easily deploy to GitHub Pages:

1. Push your code to a GitHub repository
2. Enable GitHub Pages in repository settings
3. Your dashboard will be available at `https://username.github.io/repository-name`

## 🤝 Contributing

Feel free to contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for providing the weather API
- [Font Awesome](https://fontawesome.com/) for the beautiful icons
- [Google Fonts](https://fonts.google.com/) for the Inter font family

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the browser console for errors
3. Ensure your API key is valid and active
4. Verify your internet connection

---

**Happy Weather Tracking! 🌤️**
