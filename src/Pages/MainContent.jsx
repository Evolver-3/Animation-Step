import React from 'react'
import NavClick from './tabs/NavClick'
import CircularTab from './circle/CircularTab'

const MainContent = () => {
  return (
    <div className='flex flex-col items-center justify-center pt-10 gap-y-10 px-4'>
      <h2 className='text-lg md:text-4xl font-extralight text-white'>Animation Components</h2>

      <div className='rounded-lg  w-full h-screen grid grid-cols-1 md:grid-cols-2 gap-5'>

        <NavClick/>
        <CircularTab/>

      </div>

    </div>
  )
}

export default MainContent