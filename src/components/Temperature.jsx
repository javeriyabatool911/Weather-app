import React from 'react'

function Temperature({ setCity, stats }) {
  const handleCityChange = (e) => {
    setCity(e.target.value);
  }

  return (
    <>
      {/* Search Bar */}
      <div className="flex items-center gap-2 mb-6 md:mb-8">
        <input
          type="text"
          placeholder="Enter your city"
          className="flex-1 bg-sky-50 border border-sky-200 text-slate-600 placeholder-slate-400 text-sm px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-300 transition"
          onChange={handleCityChange}
          defaultValue="Sahiwal"
        />
        <div className="p-2 bg-sky-50 border border-sky-200 rounded-xl hover:bg-sky-100 hover:scale-110 transition-all duration-200 cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-sky-500">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
        </div>
      </div>

      {/* Mobile: horizontal layout / Desktop: vertical layout */}
      <div className="flex md:flex-col items-center gap-4 md:gap-0">

        {/* Weather Icon */}
        <div className="flex justify-center md:mb-6">
          <div className="bg-gradient-to-br from-sky-100 to-blue-100 p-4 md:p-6 rounded-full shadow-inner">
            {stats.isDay !== 0 ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 md:w-16 md:h-16 text-amber-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 md:w-16 md:h-16 text-indigo-400 hover:scale-110 transition-transform duration-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
              </svg>
            )}
          </div>
        </div>

        {/* Temp + Condition */}
        <div className="flex-1 md:w-full">
          <div className="flex justify-center items-end gap-1 mb-1 md:mb-2">
            <p className="text-6xl md:text-7xl font-thin text-slate-700">{stats.temp}</p>
            <span className="text-xl md:text-2xl text-sky-400 mb-2 md:mb-3">°C</span>
          </div>
          <div className="flex justify-center mb-2 md:mb-6">
            <span className="text-slate-500 text-base md:text-lg">{stats.condition}</span>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-slate-100 my-3 md:my-4" />

      {/* Date & Location */}
      <div className="flex justify-center">
        <p className="text-slate-400 text-xs text-center">
          Today · {stats.time}
          <br />
          <span className="text-slate-500 text-sm font-medium">📍 {stats.location}</span>
        </p>
      </div>
    </>
  )
}

export default Temperature