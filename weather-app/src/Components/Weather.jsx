import React, { useEffect, useRef, useState } from 'react'
import './Weather.css'
import search_icon from '../assets/search.png'
import clear from '../assets/clear.png'
import cloud from '../assets/cloud.png'
import drizzle from '../assets/drizzle.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
import wind from '../assets/wind.png'
import humidity from '../assets/humidity.png'

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';




const Weather = () => {

    const inputRef = useRef();

    //https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

    //   const [city, setCity] = useState("")
    const [weatherData, setWeatherData] = useState({})
    const allIcons = {
        "01d": clear,
        "01n": clear,
        "02d": cloud,
        "02n": cloud,
        "03d": cloud,
        "03n": cloud,
        "04d": drizzle,
        "04n": drizzle,
        "09d": rain,
        "09n": rain,
        "10d": rain,
        "10n": rain,
        "13d": snow,
        "13n": snow,
    }
    const search = async (city) => {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

            const response = await fetch(url)
            console.log(response)
            const data = await response.json();
            console.log(data)

            if (data.cod === "404") {
                toast.error("City not found!", {
                    position: "top-center",
                    autoClose: 3000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                });
                return;
            }

            const icon = allIcons[data.weather[0].icon] || clear;

            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon: icon

            })
        } catch (error) {

            console.log(error)
        }
    }

    useEffect(() => {
        search("Russia");
    }, [])
    console.log(weatherData)
    return (

        
        <div className='weather'>
            <div className="search-bar">
                <input ref={inputRef} type="text" name="" id="" placeholder='Search...' />
                <img src={search_icon} alt="" onClick={() => search(inputRef.current.value)} />
            </div>
            <img src={weatherData.icon} alt="" className='weather-icon' />
            <p className='temp'>{weatherData.temperature}°C</p>
            <p className='location'>{weatherData.location}</p>
            <div className='weather-data'>
                <div className="col">
                    <img src={humidity} alt="" />
                    <div>
                        <p>{weatherData.humidity}%</p>
                        <span>Humidity</span>
                    </div>
                </div>
                <div className="col">
                    <img src={wind} alt="" />
                    <div>
                        <p>{weatherData.windSpeed}kmph</p>
                        <span>Wind Speed</span>
                    </div>
                </div>
            </div>
            <ToastContainer />

        </div>
    )
}

export default Weather