import React from 'react'
import NavClick from './tabs/NavClick'

const MainContent = () => {
  return (
    <div className='flex flex-col items-center justify-center pt-10 gap-y-10 px-4'>
      <h2 className='text-4xl font-extralight text-white'>Animation Components</h2>

      <div className='rounded-lg border border-neutral-700 w-full h-100 grid grid-cols-2'>

        <NavClick/>

      </div>

    </div>
  )
}

export default MainContent