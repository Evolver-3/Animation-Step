import React from 'react'

const Wrapper = ({children}) => {
  return (
    <div className='bg-gray-950 h-screen max-w-6xl'>
      {children}
    </div>
  )
}

export default Wrapper