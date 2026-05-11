import React from 'react'

const Wrapper = ({children}) => {
  return (
    <div className='bg-gray-950 min-w-full max-w-6xl'>
      {children}
    </div>
  )
}

export default Wrapper