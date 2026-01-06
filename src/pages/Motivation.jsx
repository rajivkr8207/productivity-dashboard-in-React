import React, { useEffect, useState } from 'react'
import { motivationQuotes } from '../assets/quotesdata'

const Motivation = () => {
  const [quotes, setQuotes] = useState('')
  const [autor, setAutor] = useState('')

  async function fetchMotovation() {
    const rannum = Math.floor(Math.random() * motivationQuotes.length)
    const data = (motivationQuotes[rannum])
    setQuotes(data.quote)
    setAutor(data.author)
  }
  useEffect(() => {
    fetchMotovation()
  }, [])
  
  return (
    <>
<div className=' p-4 rounded-lg'>
<h3 className="text-[var(--text)] font-bold  text-3xl leading-tight text-center drop-shadow-lg">
   {quotes}
  </h3> 
  <p className="mt-4 text-lg text-[var(--text)] font-medium text-center opacity-85">
  -{autor}
  </p>
</div>
    </>
  )
}

export default Motivation