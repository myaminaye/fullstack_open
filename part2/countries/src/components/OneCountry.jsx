import { useEffect, useState } from "react";
import weatherService from "../services/weather";

export const OneCountry = ({ country }) => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    weatherService
      .getWeather(country.latlng[0], country.latlng[1])
      .then((data) => {
        setWeather(data);
      });
  }, [country]);

  if (!weather) {
    return <p>Loading weather...</p>;
  }

  return (
    <>
      <h1>{country.name.common}</h1>

      <p>{country.capital}</p>
      <p>Area {country.area}</p>

      <h2>Languages</h2>
      <ul>
        {Object.values(country.languages).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>

      <img src={country.flags.png} width="300" />

      <h2>Weather in {country.capital[0]}</h2>

      <p>
        Temperature {(weather.main.temp - 273.15).toFixed(1)} °C
      </p>

      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />

      <p>Wind {weather.wind.speed} m/s</p>
    </>
  );
};