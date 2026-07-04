import React, { useRef, useState } from 'react'
import BlurCircle from './BlurCircle'
import { ChevronRightIcon, ChevronLeftIcon } from 'lucide-react'

export const DateSelect = ({ datetime, id }) => {

  const scrollRef = useRef(null)
  const [selectedDate, setSelectedDate] = useState(null)

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" })
  }

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" })
  }

  return (
    <div id='dateSelect' className='pt-30'>
      <div className='flex flex-col md:flex-row items-center justify-between gap-10
        relative p-8 bg-primary/10 border border-primary/20 rounded-lg'>

        <BlurCircle top='-100px' left='-100px' />
        <BlurCircle top='100px' right='0px' />

        <div>
          <p className='text-lg font-semibold'>Choose Date</p>

          <div className='flex items-center gap-6 text-sm mt-5'>

            {/* LEFT ARROW */}
            <button onClick={scrollLeft}>
              <ChevronLeftIcon width={28} />
            </button>

            {/* SCROLLER FIXED */}
            <div
              ref={scrollRef}
              className='flex overflow-x-auto no-scrollbar gap-4 md:max-w-lg px-2'
              style={{ scrollbarWidth: "none" }}
            >
              {Object.keys(datetime).map((date) => {
                const d = new Date(date)

                return (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`flex-shrink-0 flex flex-col items-center justify-center h-14 w-14 aspect-square rounded cursor-pointer 
                      ${selectedDate === date
                        ? "bg-primary text-white"
                        : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                  >
                    <span>{d.getDate()}</span>
                    <span>{d.toLocaleDateString('en-US', { month: "short" })}</span>
                  </button>
                )
              })}
            </div>

            {/* RIGHT ARROW */}
            <button onClick={scrollRight}>
              <ChevronRightIcon width={28} />
            </button>

          </div>
        </div>

        <button className='bg-primary text-white px-8 py-2 mt-6 rounded
          hover:bg-primary/90 transition-all cursor-pointer'>
          Book Now
        </button>

      </div>

      {/* Hide Scrollbar (Chrome, Safari) */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  )
}
