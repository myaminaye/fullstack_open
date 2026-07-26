const api_key = import.meta.env.VITE_OPEN_WEATHER_KEY;

import axios from "axios";

const baseUrl = `https://api.openweathermap.org/data/2.5/weather?appid=${api_key}`;

const getWeather = (lat, lon) => {
  return axios
    .get(`${baseUrl}&lat=${lat}&lon=${lon}`)
    .then((response) => response.data);
};

export default {
  getWeather
};