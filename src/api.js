const API_KEY = 'J9RFMRGXX6RBQPFHT7GUYXABL';

async function getWeather(city) {
  if (!city) {
    throw new Error('City parameter is required');
  }
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Validate that the API returned a reasonable location
    if (!data.address || !data.currentConditions) {
      throw new Error('Invalid location - no weather data found');
    }

    // Check if the returned address is completely unrelated to search
    const searchTerm = city.toLowerCase().trim();
    const returnedAddress = data.address.toLowerCase();

    // If search term is gibberish (no real letters/numbers in reasonable pattern)
    if (!/^[a-zA-Z\s,-]{2,}$/.test(searchTerm)) {
      throw new Error('Please enter a valid city name');
    }

    // If returned address doesn't contain any part of search term and search isn't super short
    if (
      searchTerm.length > 3 &&
      !returnedAddress.includes(searchTerm) &&
      !searchTerm
        .split(' ')
        .some((word) => word.length > 2 && returnedAddress.includes(word))
    ) {
      throw new Error(
        `No weather data found for "${city}". Did you mean "${data.address}"?`
      );
    }

    return {
      city: data.address,
      description: data.currentConditions.conditions,
      temp: data.currentConditions.temp,
      feelsLike: data.currentConditions.feelslike,
      humidity: data.currentConditions.humidity,
      precipitation: data.currentConditions.precip || 0,
      wind: data.currentConditions.windspeed,
      forecast: data.days.slice(0, 7).map((day) => ({
        date: day.datetime,
        temp: day.temp,
        conditions: day.conditions,
        icon: day.icon,
      })),
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return null;
  }
}

export default getWeather;
