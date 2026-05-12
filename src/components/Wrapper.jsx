import React from 'react'

const Wrapper = ({children}) => {
  return (
    <div className='bg-background min-w-full max-w-6xl'>
      {children}
    </div>
  )
}

export default Wrapper