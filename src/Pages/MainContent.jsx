import React from 'react'
import NavClick from './tabs/NavClick'
import CircularTab from './circle/CircularTab'
import DarkBtn from './Dark/DarkBtn'

const MainContent = () => {
  return (
    <div className='flex flex-col items-center justify-center pt-10 gap-y-10 px-4'>

      <div className='flex  justify-around items-center w-full'>
        <h2 className='text-lg md:text-4xl font-extralight text-foreground'>Animation Components</h2>

        <DarkBtn/>
      </div>



      <div className='rounded-lg  w-full h-screen grid grid-cols-1 md:grid-cols-2 gap-1'>

        <NavClick/>
        <CircularTab/>

      </div>

    </div>
  )
}

export default MainContent