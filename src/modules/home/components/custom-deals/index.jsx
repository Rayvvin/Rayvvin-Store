"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { FaBolt } from "react-icons/fa"

const CountdownTimer = ({ timeString }) => {
  const [timeLeft, setTimeLeft] = useState(0)

  useEffect(() => {
    const [hours, minutes, seconds] = timeString.split(":").map(Number)
    const totalSeconds = hours * 3600 + minutes * 60 + seconds
    setTimeLeft(totalSeconds)
  }, [timeString])

  useEffect(() => {
    if (timeLeft <= 0) return

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0))
    }, 1000)

    return () => clearInterval(intervalId)
  }, [timeLeft])

  const formatTime = (time) => {
    const hours = String(Math.floor(time / 3600)).padStart(2, "0")
    const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0")
    const seconds = String(time % 60).padStart(2, "0")
    return { hours, minutes, seconds }
  }

  const { hours, minutes, seconds } = formatTime(timeLeft)

  return (
    <div className="flex items-center gap-x-1 font-mono">
      {/* Hours */}
      <div className="flex items-center gap-x-1">
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 shadow-md">
          <span className="text-white text-xs md:text-sm font-extrabold tracking-tight">
            {hours}
          </span>
        </div>
        <span className="text-[10px] md:text-xs font-bold text-neutral-800 uppercase">h</span>
      </div>
      
      <span className="text-neutral-800 font-extrabold text-xs px-0.5">:</span>

      {/* Minutes */}
      <div className="flex items-center gap-x-1">
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 shadow-md">
          <span className="text-white text-xs md:text-sm font-extrabold tracking-tight">
            {minutes}
          </span>
        </div>
        <span className="text-[10px] md:text-xs font-bold text-neutral-800 uppercase">m</span>
      </div>

      <span className="text-neutral-800 font-extrabold text-xs px-0.5">:</span>

      {/* Seconds */}
      <div className="flex items-center gap-x-1">
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg px-2 py-1 shadow-md">
          <span className="text-white text-xs md:text-sm font-extrabold tracking-tight">
            {seconds}
          </span>
        </div>
        <span className="text-[10px] md:text-xs font-bold text-neutral-800 uppercase">s</span>
      </div>
    </div>
  )
}

const CustomDeals = () => {
  return (
    <div className="relative w-full h-[140px] md:h-[180px] rounded-2xl bg-gradient-to-r from-[#FFC247] via-[#FFD275] to-[#E08B00] overflow-hidden shadow-md border border-white/20 mb-8 transition-transform duration-300 hover:shadow-lg">
      
      {/* Glassy Background Circles */}
      <div className="absolute -top-12 -left-12 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-white/20 blur-2xl pointer-events-none" />
      
      {/* Mesh grid overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/5 pointer-events-none" />

      {/* Content Layout */}
      <div className="absolute inset-0 flex items-center justify-between px-4 md:px-12 z-10">
        
        {/* Left Graphics */}
        <div className="relative w-16 md:w-36 h-full flex items-end pb-1">
          <Image
            src="/rayvvin_pngs/image 10.png"
            alt="Left Graphic"
            width={171}
            height={201}
            className="object-contain max-h-[85%] w-auto select-none pointer-events-none transform hover:scale-105 transition-transform duration-500"
            priority
            unoptimized
          />
        </div>

        {/* Middle Text and Timer */}
        <div className="flex flex-col items-center justify-center text-center gap-y-2">
          <div className="flex items-center gap-x-2">
            <span className="animate-pulse bg-neutral-900 text-[#FFC247] p-1.5 rounded-full shadow-md">
              <FaBolt className="w-3.5 h-3.5 md:w-4.5 md:h-4.5" />
            </span>
            <h2 className="text-lg md:text-2xl font-black text-neutral-900 uppercase tracking-wider drop-shadow-sm">
              Flash Sales!
            </h2>
          </div>
          
          <div className="flex items-center gap-x-2 bg-white/30 backdrop-blur-md rounded-xl px-3 py-1.5 border border-white/25 shadow-sm">
            <span className="text-[10px] md:text-xs font-bold text-neutral-900 uppercase tracking-widest">
              Ends In:
            </span>
            <CountdownTimer timeString="02:00:00" />
          </div>
        </div>

        {/* Right Graphics */}
        <div className="relative w-16 md:w-32 h-full flex items-end justify-end pb-1">
          <Image
            src="/rayvvin_pngs/image 12.png"
            alt="Right Graphic"
            width={142}
            height={111}
            className="object-contain max-h-[80%] w-auto select-none pointer-events-none transform hover:scale-105 transition-transform duration-500"
            priority
            unoptimized
          />
        </div>

      </div>
    </div>
  )
}

export default CustomDeals
