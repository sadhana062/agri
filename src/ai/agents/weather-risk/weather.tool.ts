export interface WeatherForecastObservation {
  temperatureC: number;
  precipitationChance: number;
  windSpeedKph: number;
}

export const fetchWeatherForecast = async (location: { lat: number; lon: number }): Promise<WeatherForecastObservation> => {
  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,precipitation_probability,wind_speed_10m`);
    if (!response.ok) {
      throw new Error("Weather API request failed");
    }
    const payload = await response.json();
    return {
      temperatureC: payload.current?.temperature_2m ?? 24,
      precipitationChance: payload.current?.precipitation_probability ?? 20,
      windSpeedKph: payload.current?.wind_speed_10m ?? 12,
    };
  } catch {
    return {
      temperatureC: 24,
      precipitationChance: 20,
      windSpeedKph: 12,
    };
  }
};
