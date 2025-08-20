// Search Elements
const searchInput = document.querySelector('#search-location');
const searchButton = document.querySelector('[data-element="submit-button"]');
const loadingDialog = document.querySelector('#load-screen-dialog');
const loadingImage = document.querySelector('[data-element="load-screen"]');
const tempToggle = document.querySelector('#temp-toggle');

// Primary Weather Display
const locationDisplay = document.querySelector('[data-address]');
const conditionsDisplay = document.querySelector('[data-conditions]');
const mainIcon = document.querySelector('#main-icon');
const temperatureDisplay = document.querySelector('[data-temperature]');

// Secondary Weather Conditions
const feelsLikeDisplay = document.querySelector('[data-feelsLike]');
const humidityDisplay = document.querySelector('[data-humidity]');
const precipitationDisplay = document.querySelector('[data-precipitation]');
const windspeedDisplay = document.querySelector('[data-windspeed]');

// Forecast Elements
const forecastDays = document.querySelectorAll('[data-day]');
const forecastIcons = document.querySelectorAll('[data-forecast-icon]');
const forecastTemps = document.querySelectorAll('[data-temp]');
const forecastDivs = document.querySelectorAll('[data-forecast]');

// Container Elements
const mainContainer = document.querySelector('#main-container');
const primaryConditionsDiv = document.querySelector('.primary-conditions');
const secondaryConditionsDiv = document.querySelector(
  '.secondary-conditions-div'
);
const forecastContainer = document.querySelector('.forecast-container');

const tempToggleButton = document.querySelector('#temp-toggle');
const tempToggleDisplay = document.querySelector('[data-temp-toggle]');

// Export all selectors
export {
  // Search
  searchInput,
  searchButton,
  loadingDialog,
  loadingImage,
  tempToggle,

  // Primary weather
  locationDisplay,
  conditionsDisplay,
  mainIcon,
  temperatureDisplay,

  // Secondary conditions
  feelsLikeDisplay,
  humidityDisplay,
  precipitationDisplay,
  windspeedDisplay,

  // Forecast
  forecastDays,
  forecastIcons,
  forecastTemps,
  forecastDivs,

  // Containers
  mainContainer,
  primaryConditionsDiv,
  secondaryConditionsDiv,
  forecastContainer,

  // Temp Toggle
  tempToggleDisplay,
  tempToggleButton,
};
