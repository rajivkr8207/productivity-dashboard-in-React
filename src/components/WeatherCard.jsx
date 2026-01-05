import axios from "axios";
import React, { useEffect, useState } from "react";

const WeatherCard = () => {
  const [weatherdata, setweatherdata] = useState(null);
  const [realtime, setRealtime] = useState(null);
  const [weatherpic, setWeatherpic] = useState(null);
  const date = new Date();
  const dateString = date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const apiKey = import.meta.env.VITE_WEATHER_API;
  async function fetchweather(city) {
    try {
      const res = await axios.post(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      setweatherdata({
        city: res.data.name,
        temp: res.data.main.temp,
        humidity: res.data.main.humidity,
        feels_like: res.data.main.feels_like,
        wind: res.data.wind.speed,
        sunrise: res.data.sys.sunrise,
        sunset: res.data.sys.sunset,
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function fetchcity() {
    try {
      const res = await axios.get("https://ipinfo.io/json");
      return res.data.city;
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    async function getcity() {
      const city = await fetchcity();
      if (city) {
        fetchweather(city);
      }
    }
    getcity();
    daypicimg();
  }, []);

  function getDatetime() {
    const week = new Date().getDay();
    const fulltime = new Date().toLocaleTimeString();
    const weekname = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    setRealtime(`${weekname[week]} ${fulltime}`);
  }
  setInterval(() => {
    getDatetime();
  }, 1000);

  const alldaypic = [
    {
      name: "morning",
      piclink:
        "https://images.unsplash.com/photo-1465488867967-ffb57e7f0a89?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "afternoon",
      piclink:
        "https://images.unsplash.com/photo-1577257107590-fc448601f16a?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "night",
      piclink:
        "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1494&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  function daypicimg() {
    const time = new Date().toTimeString();
    const realtime = time.split(" ");
    const daytime = realtime[0].slice(0, 2);
    if (daytime > 5 && daytime < 12) {
      setWeatherpic(alldaypic[0].piclink);
    } else if (daytime >= 12 && daytime <= 16) {
      setWeatherpic(alldaypic[1].piclink);
    } else {
      setWeatherpic(alldaypic[2].piclink);
    }
  }

  return (
    <div
      className="container mx-auto my-8 lg:p-12 p-2 rounded-lg lg:min-h-[45vh] lg:h-auto h-auto bg-cover  relative flex items-center justify-center"
      style={{
        backgroundImage: `url(${weatherpic})`,
      }}
    >
      <div className="w-full h-auto bg-black/30 text-white  backdrop-blur-sm rounded-xl p-6 flex justify-between items-center gap-12 flex-wrap mx-4">
        <div className="flex flex-col items-start justify-center lg:gap-5">
          <div className="lg:text-4xl text-lg font-bold ">{dateString}</div>
          <div className="lg:text-6xl text-2xl font-bold ">{realtime}</div>
          <div className="lg:text-3xl text-xl font-semibold">
            {weatherdata?.city}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center mb-2">
          <div className="lg:text-8xl text-6xl font-bold">
            {weatherdata?.temp}°C
          </div>
          <div className="text-md mt-1">
            Feels like:{" "}
            <span className="font-medium">{weatherdata?.feels_like}°C</span>
          </div>
          <div className="flex justify-between w-full mt-4 space-x-3">
            <div className="flex flex-col items-center">
              <span className="text-xs">Humidity</span>
              <span className="font-bold">{weatherdata?.humidity}%</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs">Wind</span>
              <span className="font-bold">{weatherdata?.wind} km/h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
