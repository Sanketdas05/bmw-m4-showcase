import React from 'react'

export const Overlay = () => {
  return (
     <><div className="fixed inset-0 z-2 flex justify-center items-center pointer-events-none select-none"></div><div className=' min-h-screen w-full overflow-hidden'>
      <div className='absolute  left-8'> {/* Absolute positioning for exact control */}
        <div className='relative inline-block'>
          <h1 className='font-[Heading] font-bold text-[10vw] absolute z-10 text-[#E2D4B7] top-0 left-0'>
            BMW
          </h1>
          <h1 className='font-[Heading] font-bold text-[10vw] Outline transform translate-x-4 translate-y-3'>
            BMW
          </h1>
          <h1 className='font-[Regular] font-bold text-[3vw] absolute z-10 top-48 left-4 text-[#E2D4B7]'>
            M4 G82 2021
          </h1>
        </div>
      </div>
    </div></>
    
  )
}
