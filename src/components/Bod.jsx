import React from 'react'

const Bod = ({children}) => {
  return (

    <div className='w-full h-80 items-center flex justify-center rounded-sm border-2 border-neutral-500 overflow-hidden'>
      
        {children}

    </div>
  )
}

export default Bod