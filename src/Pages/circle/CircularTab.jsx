import React from 'react'
import Bod from '../../components/Bod'

const data=[
  {
    id:1,
    color:"var(--color-blue-300)",
    text:'This is not a blue color!!',
    headings:"Absolute Blue"
  },
  {
    id:2,
    color:'var(--color-red-200)',
    text:'This is not a red color!!',
    headings:"Absolute Red"
  },
  {
    id:3,
    color:'var(--color-green-200)',
    text:'This is not a green color!!',
    headings:"Absolute Green"
  },
  {
    id:4,
    color:'var(--color-yellow-200)',
    text:'This is not a blue color!!',
    headings:"Absolute Yellow" 
  }
]

const CircularTab = () => {
  return (
    <Bod>
      <div className='flex flex-col gap-2 '>
        {
          data.map((item)=>(
            <div 
            key={item.id}
            className='flex gap-2 '>

              <div className='rounded-lg bg-gray-700 w-60 p-2 flex  gap-x-5 justify-between'>


                <h2
                  className='size-20 rounded-xs bg-neutral-800'
                  style={{
                  border:`2px solid ${item.color}`,
                  borderColor:item.color
                  }}/>

                  <div className='flex flex-col gap-y-5 justify-around'>
                    <h2 className='text-md font-semibold text-yellow-100'>{item.headings}</h2>
                    <p className='text-sm leading-tight text-white'>{item.text}</p>
                  </div>

               

              </div>
              
            
            </div>
          ))
        }

      </div>
    </Bod>
  )
}

export default CircularTab