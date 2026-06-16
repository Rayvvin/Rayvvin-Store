"use client"

import React from "react"

const InfoCard = ({ region, color }) => {
  const IconComponent = region?.icon

  return (
    <div className="bg-white border border-neutral-100 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-center gap-3 md:gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:border-neutral-200 hover:shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-0.5 transition-all duration-300 min-h-full">
      {region ? (
        <div 
          className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold shadow-sm"
          style={{ 
            backgroundColor: `${color}15`, 
            color: color 
          }}
        >
          {IconComponent ? <IconComponent className="w-5 h-5" /> : "V"}
        </div>
      ) : (
        <div className="w-11 h-11 rounded-xl animate-pulse bg-neutral-100 flex-shrink-0" />
      )}
      
      <div className="flex flex-col items-center md:items-start text-center md:text-left gap-y-0.5 w-full min-w-0">
        <h4 className="text-[10px] text-neutral-400 font-extrabold uppercase tracking-widest truncate w-full">
          {region?.name || "Metric"}
        </h4>
        {region?.value ? (
          <div className="text-xs md:text-sm font-bold text-neutral-800 line-clamp-2 leading-tight w-full">
            {region.value}
          </div>
        ) : (
          <div className="w-16 h-4 animate-pulse bg-neutral-100 rounded mt-1" />
        )}
      </div>
    </div>
  )
}

export default InfoCard
