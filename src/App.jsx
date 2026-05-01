import { useState } from "react";
import './App.css';


function App(){
  async function getWeather() {
  try {
    const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=91c5ad517e1561abc8202468b645a283&units=metric`    )
    const data = await response.json()
    setWeather(data)
  } catch(error) {
    console.log(error)
  }
}
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  return(
<div>
<h1>write your name</h1>
<input 
  type="text" 
  placeholder="Enter city name"
  value={city}
  onChange={(e) => setCity(e.target.value)}
/>
<button onClick={getWeather}>Search</button>
<div>
  {weather ? (
    <>
      <h2>{weather.name}</h2>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Weather: {weather.weather[0].description}</p>
    </>
  ) : (
    <p>Enter a city name</p>
  )}
</div>
</div>

  )
}


export default App;