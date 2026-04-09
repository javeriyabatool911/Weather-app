import './App.css'
import Temperature from './components/Temperature'
import Highlights from './components/Highlights'
import { useEffect, useState } from 'react'

function App() {
  const [city, setCity] = useState("Sahiwal");
  const [weatherData, setWeatherData] = useState(null);
  const apiURL = `https://api.weatherapi.com/v1/current.json?key=175ff7fc17a14e42a97200959260804&q=${city}&aqi=no`;

  useEffect(() => {
    fetch(apiURL)
      .then((response) => {
        if (!response.ok) throw new Error("Something went wrong");
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setWeatherData(data);
      })
      .catch((e) => {
        console.log(e);
      })
  }, [city])

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 flex items-start justify-center pt-8 md:pt-16 px-4 md:px-8 pb-8">
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-5xl">

          {/* Left Panel - Temperature */}
          <div className="w-full md:w-72 md:flex-shrink-0 bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-xl shadow-blue-100 border border-white/80">
            {weatherData && (
              <Temperature
                setCity={setCity}
                stats={{
                  temp: weatherData?.current?.temp_c,
                  condition: weatherData?.current?.condition?.text,
                  isDay: weatherData?.current?.is_day,
                  location: weatherData?.location?.name,
                  time: weatherData?.location?.localtime
                }}
              />
            )}
          </div>

          {/* Right Panel - Highlights */}
          <div className="flex-1">
            <h2 className="text-slate-500 text-sm font-semibold mb-4 tracking-widest uppercase">
              Today's Highlights
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {weatherData && (
                <>
                  <Highlights stats={{ title: "Wind Status",  value: weatherData.current.wind_mph,   unit: "mph",  direction: weatherData.current.wind_dir }} />
                  <Highlights stats={{ title: "Humidity",     value: weatherData.current.humidity,    unit: "%"  }} />
                  <Highlights stats={{ title: "Visibility",   value: weatherData.current.vis_miles,   unit: "miles" }} />
                  <Highlights stats={{ title: "Air Pressure", value: weatherData.current.pressure_mb, unit: "mb" }} />
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default App