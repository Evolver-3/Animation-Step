// import React,{useState} from 'react'
// import {motion} from 'motion/react'

// const navLinks=["","","","",""]
// const NavClick = () => {
//   const [activeIdx,setActiveIdx]=useState(0)
//   return (

//       <main className='w-full h-full flex items-center justify-center border-r '>
//         <div className='relative flex items-center gap-4 rounded-2xl '>
//           <motion.div
//             className='absolute bg-red-400 rounded-full size-7'
//             animate={{
//               x:activeIdx * 44
//             }}
//             transition={{
//               type:"spring",
//               stiffness:300,
//               damping:25
//             }}>
//           </motion.div>

//           {navLinks.map((item,i)=>(
//             <button
//             key={i}
//             onClick={()=>setActiveIdx(i)}
//             className=' rounded-full bg-neutral-500  text-center text-sm font-semibold cursor-pointer size-6'>
//               {item}
//             </button> 
//           ))}
//         </div>
      
//       </main>

//   )
// }

// export default NavClick


import React, {useState} from 'react'
import {motion} from 'motion/react'

const navLinks=["1","2","3","4","5"]

const NavClick = () => {
  const [activeIdx,setActiveIdx]=useState(0)

  return (
    <div className='w-full h-full items-center flex justify-center'>
      <div className='flex items-center gap-4 bg-neutral-500 p-3 rounded-full'>

        {navLinks.map((item,i)=>(
          <button
          key={i}
          onClick={()=>setActiveIdx(i)}
          className='relative size-8 flex items-center justify-center'>

            {activeIdx=== i &&(
              <motion.div
              layoutId='active-pill'
              className='absolute inset-0 bg-white rounded-full 
              shadow-[inset_0.1px_-0.1px_10px_0.1px_#1a202c] ring ring-neutral-600'
              transition={{
                type:'spring',
                bounce:0.35,
                duration:0.6
              }}/>
            )}
            <span className='relative z-10 text-neutral-900 font-semibold text-sm font-sans'>
              {item}

            </span>
            
          </button>
        ))}
         
      </div>

    </div>
  )
}

export default NavClick