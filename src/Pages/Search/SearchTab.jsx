import React from 'react'
import Bod from '../../components/Bod'
import { motion } from 'motion/react'
import {Search} from 'lucide-react'

const SearchTab = () => {
  return (
    <Bod>
      <div className='w-full h-full flex items-center justify-center px-10'>

        <div className='w-full p-1 rounded-full bg-white flex overflow-hidden'>

          <div className='flex-1'></div>

          {/* main content */}
          
          <div className='relative inline-flex rounded-full p-px  overflow-hidden'>

          <motion.div
          className='absolute -inset-3 rounded-full blur-2xl opacity-70 '
          animate={{
            rotate:360,
            
          }}
          transition={{
            duration:8,
            repeat:Infinity,
            ease:"linear"
          }}
          style={{
            background:"conic-gradient(from 0deg, #ff4d4d,#ffd24d,#4dff88,#4dd2ff,#7a5cff,#ff4d4d)"
          }}/>

          <motion.div
          className='absolute -inset-full rounded-full '
          animate={{  rotate:360
          }}
          transition={{
            duration:8,
            repeat:Infinity,
            ease:"linear"
          }}
          style={{
            background:"conic-gradient(from 0deg, #ff4d4d,#ffd24d,#4dff88,#4dd2ff,#7a5cff,#ff4d4d)"
          }}
          />

          <button 
          className='relative z-10 flex items-center gap-3 px-8 py-4 rounded-full  text-zinc-700 justify-center bg-white '
          >
          <Search className="w-5 h-5"/>

          <span className='text-xl font-light'>
              Text
            </span>
          </button>

        </div>
        </div>

      </div>
    </Bod>
  )
}

export default SearchTab