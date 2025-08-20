import './styles.css';
import getWeather from './api';
import {
  searchInput,
  searchButton,
  loadingDialog,
  locationDisplay,
  conditionsDisplay,
  mainIcon,
  temperatureDisplay,
  feelsLikeDisplay,
  humidityDisplay,
  precipitationDisplay,
  windspeedDisplay,
  forecastDays,
  forecastIcons,
  forecastTemps,
  tempToggleDisplay,
} from './dom';

// Temperature unit state
let isCelsius = false;
let currentWeatherData = null;

if (mainIcon.src === '') {
  mainIcon.classList.add('visibility');
} else {
  mainIcon.classList.remove('visibility');
}

// Function to convert Fahrenheit to Celsius
function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

// Function to format temperature based on current unit
function formatTemperature(tempF) {
  if (isCelsius) {
    return `${Math.round(fahrenheitToCelsius(tempF))}°C`;
  }
  return `${Math.round(tempF)}°F`;
}

// Function to toggle temperature units
function toggleTemperatureUnit() {
  isCelsius = !isCelsius;
  const toggleButton = document.querySelector('#temp-toggle');
  toggleButton.textContent = isCelsius ? '°F' : '°C';
  tempToggleDisplay.textContent = `Current Temp: ${isCelsius ? '°C' : '°F'}`;
  // Re-display current weather data with new units
  if (currentWeatherData) {
    displayWeatherData(currentWeatherData);
  }
}

// Function to get weather icon URL based on condition
function getWeatherIconUrl(iconCode) {
  // Visual Crossing weather icons mapping
  const baseUrl =
    'https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/SVG/1st%20Set%20-%20Monochrome/';
  return `${baseUrl}${iconCode}.svg`;
}

// Function to display weather data
function displayWeatherData(data) {
  // Store current data for unit conversion
  currentWeatherData = data;

  // Display main weather info
  locationDisplay.textContent = data.city;
  conditionsDisplay.textContent = data.description;
  temperatureDisplay.textContent = formatTemperature(data.temp);

  // Set main weather icon
  if (data.forecast && data.forecast[0] && data.forecast[0].icon) {
    mainIcon.src = getWeatherIconUrl(data.forecast[0].icon);
    mainIcon.alt = data.description;
    mainIcon.style.display = 'block';
  }

  // Display secondary conditions
  feelsLikeDisplay.textContent = formatTemperature(data.feelsLike);
  humidityDisplay.textContent = `${data.humidity}%`;
  precipitationDisplay.textContent =
    data.precipitation > 0 ? `${data.precipitation.toFixed(2)}"` : 'None';
  windspeedDisplay.textContent = `${Math.round(data.wind)} mph`;

  // Display 7-day forecast
  data.forecast.forEach((day, index) => {
    if (index < forecastDays.length) {
      const date = new Date(day.date);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

      forecastDays[index].textContent = dayName;
      forecastTemps[index].textContent = formatTemperature(day.temp);

      // Set forecast icons
      if (day.icon && forecastIcons[index]) {
        forecastIcons[index].src = getWeatherIconUrl(day.icon);
        forecastIcons[index].alt = day.conditions;
        forecastIcons[index].style.display = 'block';
      }
    }
  });
}

// Add event listener for search button
document.addEventListener('DOMContentLoaded', () => {
  // Create and add temperature toggle button
  const tempToggle = document.createElement('button');
  tempToggle.id = 'temp-toggle';
  tempToggle.className = 'temp-toggle-btn'; // Add class for styling
  tempToggle.textContent = '°C';
  tempToggle.title = 'Toggle temperature unit';

  // Insert toggle button after search button
  const searchDiv = document.querySelector('#search-div');
  searchDiv.appendChild(tempToggle);

  // Add toggle functionality
  tempToggle.addEventListener('click', toggleTemperatureUnit);

  searchButton.addEventListener('click', async () => {
    const city = searchInput.value.trim();
    if (city) {
      // Show loading dialog
      loadingDialog.showModal();

      try {
        const weatherData = await getWeather(city);
        if (weatherData) {
          displayWeatherData(weatherData);
          console.log('Weather Data:', weatherData);
          console.log('City:', weatherData.city);
          console.log(`Current Temp: ${formatTemperature(weatherData.temp)}`);
          console.log('Forecast Days:', weatherData.forecast.length);
          searchInput.value = ''; // Clear search after successful search
        } else {
          alert('City not found. Please check the spelling and try again.');
        }
      } catch (error) {
        console.error('Error displaying weather:', error);
        alert(
          'Failed to get weather data. Please check your internet connection and try again.'
        );
      } finally {
        // Hide loading dialog
        loadingDialog.close();
      }
    }
  });

  // Allow Enter key to trigger search
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      searchButton.click();
    }
  });
});
