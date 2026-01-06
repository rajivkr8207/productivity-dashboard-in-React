import React, { useEffect, useState } from 'react'

const Dailyplainer = () => {
  const [allHour, setallHour] = useState([])
  const [dailyplainer, setDailyplainer] = useState(JSON.parse(localStorage.getItem('rjdailyplainer')) || {})

  function hourmaker() {
    let hour = Array.from({length:18}, function(_,idx) {
      return `${6+idx}:00-${7+idx}:00`
    })
    setallHour(hour)
  }
  useEffect(() => {
    hourmaker()
  }, [])
  const handleAddplainer = (value, idx) => {
    setDailyplainer((prev) => {
      const updated = { ...prev, [idx]: value }
      localStorage.setItem('rjdailyplainer', JSON.stringify(updated))
      return updated
    })
  }
  
  return (
    <>
    <div className='w-full grid lg:grid-cols-2 grid-cols-1 gap-6'>
    {allHour.map((item, idx)=>{
      return (
        <div key={idx} className='lg:w-md w-full flex flex-col  p-3 rounded-xl bg-[var(--primary-bg)]/30 backdrop-blur-lg'>
        <label htmlFor={`${idx}`} className='text-lg font-semibold'>{item}</label>
        <input value={dailyplainer[idx]} onChange={(e)=>{handleAddplainer(e.target.value, idx)}} type="text"  id={`${idx}`} className='border-none outline-none px-1 py-2 rounded-lg font-semibold capitalize' autoComplete='off'  />
      </div>
      )
    })}
    </div>
   
    
    </>
  )
}

export default Dailyplainer