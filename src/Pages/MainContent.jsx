import React,{useState} from 'react'
import NavClick from './tabs/NavClick'
import CircularTab from './circle/CircularTab'
import DarkBtn from './Dark/DarkBtn'
import SearchTab from './Search/SearchTab'
import {Menu,X} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

const MainContent = () => {
  
  const [sideOpen,setSideOpen]=useState(true)
  return (
    <div className='w-full h-full flex overflow-hidden'>

      <aside
      className={`h-full bg-leftcolor shadow-soft transition-all duration-300 overflow-hidden ${sideOpen? 'w-30 md:w-60':'w-0 delay-100'}`}>

        <div
        className='w-30 md:w-60 h-full p-4'>
          <div className='flex items-center justify-between mb-6'>
            <h2></h2>

            <motion.button
            animate={{
              rotate:sideOpen?180:0
            }}
            transition={{
              duration:0.3
            }}
          className={` p-3 rounded-full bg-circlecolor shadow-sm `}
          onClick={()=>setSideOpen(false)}>
            <Menu className='w-5 h-5 text-tabcolor'/>
          </motion.button>
          </div>
        </div>

      </aside>

      <main className='flex-1 h-full transition-all duration-300 overflow-auto'>
        <div className='p-4 '>

        <div className='flex justify-around'>
          <AnimatePresence mode="sync">

            {!sideOpen && (
            <motion.button
              initial={{
                opacity:0,
                rotate:90
              }}
              animate={{
                opacity:1,
                rotate:0
              }}
              exit={{
                opacity:0,
              }}
              transition={{
                delay:sideOpen? 0:0.3
                
                
              }}
              
              className={`mb-6 p-3 rounded-full bg-circlecolor shadow-sm`}
              onClick={()=>setSideOpen(true)}>
                
                <Menu className='w-5 h-5 text-tabcolor'/>
            </motion.button>
            )}
          </AnimatePresence>

          
          <div className='flex  justify-around items-center w-full p-3'>
            <h2 className='text-lg md:text-4xl font-extralight text-foreground'>Animation Components</h2>
            
            <DarkBtn/>
          </div>
        </div>

      <div className='rounded-lg  w-full h-screen grid grid-cols-1 md:grid-cols-2 gap-1'>

        <NavClick/>
        <CircularTab/>
        <SearchTab/>

      </div>
          

        </div>
        
      </main>

    </div>
  )
}

export default MainContent