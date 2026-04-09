import React from 'react'

function Highlights({ stats }) {
  return (
    <div className="bg-white/70 backdrop-blur-md border border-white/80 rounded-2xl p-4 md:p-5 flex flex-col gap-3 shadow-md shadow-blue-50 hover:shadow-lg hover:scale-[1.02] transition-all duration-200">

      {/* Title */}
      <h2 className="text-slate-400 text-xs font-semibold tracking-widest uppercase">
        {stats.title}
      </h2>

      {/* Value + Unit */}
      <div className="flex items-end gap-1">
        <span className="text-3xl md:text-4xl font-light text-slate-700">{stats.value}</span>
        <span className="text-sky-400 text-sm mb-1">{stats.unit}</span>
      </div>

      {/* Direction */}
      {stats.direction && (
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-sky-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
          </svg>
          <div>{stats.direction}</div>
        </div>
      )}

      {/* Humidity Bar */}
      {stats.title === "Humidity" && (
        <div className="w-full bg-sky-100 rounded-full h-1.5 mt-1">
          <div
            className="bg-gradient-to-r from-sky-400 to-blue-400 h-1.5 rounded-full transition-all duration-700"
            style={{ width: `${stats.value}%` }}
          />
        </div>
      )}

    </div>
  )
}

export default Highlights