import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [search, setSearch] = useState("Thoothukudi");
  const [city,setCity] =useState(null);

  const getWeatherData = async () => {
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=d321c253d964c5cc859e3d3e7a9b5cd0&units=metric`)
    let result = await response.json();
    console.log(result);
    setCity(result);
  }
  useEffect(() => {
    getWeatherData();
  },[search])

  return (
    <div className="App">
      <div className='weather-card'>
        <div className="search">
          <input type='search' placeholder='enter city name' spellCheck="false"onChange={(e)=>setSearch(e.target.value)}/> 
        </div>
        <div className="weather">
          <img className='weather-icon' src="https://img.icons8.com/?size=100&id=TquwKm18epOW&format=png&color=000000"></img>
          <h1 className='temp'>{city?.main?.temp}</h1>
          <h1 className='city'>{city?.name}</h1>
          <div className="details">
            <div style={{display:'flex'}} className='col'>
              <img className='humid' src='https://img.icons8.com/?size=100&id=qnVnsIiJZsxS&format=png&color=000000'></img>
              <div className="info">
                <p className='temp'>{city?.main?.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
            <div className="col">
              <img className='wind' src='https://img.icons8.com/?size=100&id=17001&format=png&color=000000'></img>
              <div className="info">
                <p className='wind'>{city?.wind?.speed}km/h</p>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
     
    </div>
  );

}

export default App
