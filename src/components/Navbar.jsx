import React from 'react'

const Navbar = () => {
  return (
    <div className='lg:w-10/12 mx-auto rounded-b-lg text-white  w-full h-16 bg-black/80 border  backdrop-blur-lg  p-6 flex justify-between items-center'>
      <div className='w-full flex items-center justify-between'>
        <div className='text-2xl font-bold'>Productivity Dashboard</div>
       <div className='flex gap-4 items-center justify-center'>
        <button className='bg-lime-300 px-4 py-2  text-black  font-semibold rounded-md'>Change Theme</button>
       </div>
      </div>
    </div>
  )
}

export default Navbar