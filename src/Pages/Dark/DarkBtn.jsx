import React, { useEffect ,useState} from 'react'
import { motion } from 'motion/react'

const DarkBtn = () => {

  const [darkMode,setDarkMode]=useState(()=>
  localStorage.getItem("theme")==="dark")

  useEffect(()=>{
    const root=document.documentElement 

    if(darkMode){
      root.classList.add("dark")
      localStorage.setItem("theme","dark")
    }else{
      root.classList.remove("dark")
      localStorage.setItem("theme","light")
    }
  },[darkMode])

  return (

    <button 
    onClick={()=>setDarkMode(prev=>!prev)}
    className='darkbtn-main'>
      <motion.span
      animate={{
        x:darkMode ? 36 :0
      }}
      transition={{
        type:"spring",
        stiffness:500,
        damping:30
      }}
      className='main-btn '>
        <svg  
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-[18px] text-svgcolor"
        >

          <motion.path 
          initial={{ }}
          animate={{
            opacity:darkMode?0:1,
            scale:darkMode? 0.5:1
          }}
          transition={{
            duration:0.25,ease:"easeInOut"
          }}
          style={{transformOrigin:"center"}}
          d="M12 17.01c2.76 0 5.01-2.25 5.01-5.01S14.76 6.99 12 6.99 6.99 9.24 6.99 12s2.25 5.01 5.01 5.01M12 9c1.66 0 3.01 1.35 3.01 3.01s-1.35 3.01-3.01 3.01-3.01-1.35-3.01-3.01S10.34 9 12 9m1 10h-2v3h2zm0-17h-2v3h2zM2 11h3v2H2zm17 0h3v2h-3zM4.22 18.36l.71.71.71.71 1.06-1.06 1.06-1.06-.71-.71-.71-.71-1.06 1.06zM19.78 5.64l-.71-.71-.71-.71-1.06 1.06-1.06 1.06.71.71.71.71 1.06-1.06zm-12.02.7L6.7 5.28 5.64 4.22l-.71.71-.71.71L5.28 6.7l1.06 1.06.71-.71zm8.48 11.32 1.06 1.06 1.06 1.06.71-.71.71-.71-1.06-1.06-1.06-1.06-.71.71z"/>

          <motion.path 
          initial={{ }}
          animate={{
            opacity:darkMode?1:0,
            scale:darkMode? 1:0.5
          }}
          transition={{
            duration:0.25,ease:"easeInOut"
          }}
          style={{transformOrigin:"center"}}
          d="M12 17.01c2.76 0 5.01-2.25 5.01-5.01S14.76 6.99 12 6.99 6.99 9.24 6.99 12s2.25 5.01 5.01 5.01M12 9c1.66 0 3.01 1.35 3.01 3.01s-1.35 3.01-3.01 3.01-3.01-1.35-3.01-3.01S10.34 9 12 9m1 10h-2v3h2zm0-17h-2v3h2zM2 11h3v2H2zm17 0h3v2h-3zM4.22 18.36l.71.71.71.71 1.06-1.06 1.06-1.06-.71-.71-.71-.71-1.06 1.06zM19.78 5.64l-.71-.71-.71-.71-1.06 1.06-1.06 1.06.71.71.71.71 1.06-1.06zm-12.02.7L6.7 5.28 5.64 4.22l-.71.71-.71.71L5.28 6.7l1.06 1.06.71-.71zm8.48 11.32 1.06 1.06 1.06 1.06.71-.71.71-.71-1.06-1.06-1.06-1.06-.71.71z"/>


        </svg>
       
      </motion.span>
    </button>
  )
}

export default DarkBtn
