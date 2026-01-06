import React from 'react'
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className='lg:w-10/12 mx-auto  text-[var(--text)]  w-full h-16 bg-[var(--text)]/10 border-b  backdrop-blur-lg  lg:p-6 px-2 bg-transparent flex justify-between items-center'>
      <div className='w-full flex items-center justify-between'>    
        <div className='lg:text-2xl text-lg font-bold'>Productivity Dashboard</div>
       <div className='flex gap-4 items-center justify-center'>
        <button onClick={toggleTheme} className='bg-lime-300 px-4 py-2  text-black lg:text-lg text-sm  whitespace-nowrap font-medium  flex gap-2 justify-center items-center   rounded-md'>{theme === "light" ? <Moon />: <Sun />}{theme === "light" ? ("Dark"): "Light"}</button>
       </div>
      </div>
    </div>
  )
}

export default Navbar