import { useState,useEffect } from "react";



export default function WeatherPage(){
const [city, setCity] = useState("");
const [weather, setWeather] = useState(null);
          const API_KEY = "a07b201a573237ea8a698bc5d30c9f0a";


          useEffect(() => {
  const fetchWeather = () => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => setWeather(data))
      .catch((err) => console.error("Error fetching default city:", err));
  };

  
  fetchWeather();
     const intervalId = setInterval(fetchWeather, 10000);
     return () => clearInterval(intervalId);
}, []);

const handleSubmit = async(e)=>{
    
e.preventDefault();


 if (!city) return alert("Please enter city name");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      console.log({
  city: data.name,
  temp: data.main.temp,
  humidity: data.main.humidity
});
      setWeather(data);
    } catch (err) {
      console.error("Error fetching weather data:", err);
    }

};

    return(
<>
<form onSubmit = {handleSubmit} className="flex gap-2 mb-4 bg-green-100">
    <input type ="text" value = {city} onChange={(e)=> setCity(e.target.value)} placeholder="enter city name"  className="border p-2 flex-1 rounded"/>
    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  fetchweather
</button>
</form>
 {weather && weather.main && (
        <div className="bg-gray-200 p-4 rounded">
          <h2>City: {weather.name}</h2>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Condition: {weather.weather[0].description}</p>
          <p>humidity: {weather.main.humidity}</p>
        </div>
      )}

</>

    )
}
