import React, { useState } from 'react'
import Button from '../components/Button'
import { Plus, SquarePen, Trash2 } from 'lucide-react'

const Todo = () => {
  const [title, setTiltle] = useState('')
  const [alltodos, setAlltodos] = useState(JSON.parse(localStorage.getItem('rjtodos')) || [])
  const [updatetask, setUpdatetask] = useState(false)
  const [todoid, setTodoId] = useState()

  const handleSubmit = (e)=>{
    e.preventDefault()
    if(!title.trim()) return
    let alltodo = [...alltodos]
    if(todoid && updatetask){
      alltodo = alltodos.map((item) =>
        item.id == todoid ? { ...item,
          title: title,
          completed: false } : item
      )
      setUpdatetask(false)
      setTodoId('')
    }else{
      alltodo.push({
        id:Date.now(),
        title:title,
        completed:false
      })
    }
    localStorage.setItem('rjtodos', JSON.stringify(alltodo))
    setAlltodos(alltodo)
    setTiltle('')
  }
const handleEdit = (id)=>{
  setTodoId(id)
  setUpdatetask(true)
  const collectdata = alltodos.filter((item)=> item.id == id)
  setTiltle(collectdata[0].title)
}
  const handleDlete = (id)=>{
    const filterdata = alltodos.filter((item)=> item.id != id)
    localStorage.setItem('rjtodos', JSON.stringify(filterdata))
    setAlltodos(filterdata)
  }
  const handleCompleted = (id)=>{
    const completeddata = alltodos.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    )
    localStorage.setItem('rjtodos', JSON.stringify(completeddata))
    setAlltodos(completeddata)
  }

  return (  
    <>

  <h1 className="text-3xl font-bold mb-4 text-center" style={{letterSpacing: '0.1em'}}>Todo</h1>

<div className="flex items-center gap-3 mb-6">
  <form onSubmit={(e)=>handleSubmit(e)} className='flex items-center gap-3 mb-6'>

  <input
    type="text"
    value={title}
    onChange={(e)=>setTiltle(e.target.value)}
    placeholder="Add a new task"
    className="flex-grow border border-[var(--text)] text-white font-semibold rounded-full px-4 py-2 focus:outline-none "
    />
   <button type='submit' className="ml-2 text-black bg-white/50 border border-[var(--text)] rounded-full p-2 rounded focus:outline-none transition">
    <Plus />
   </button>

    </form>
</div>
{alltodos.map((item, idx)=>{
  return (
<div key={idx} className="space-y-4">
  <div className="lg:w-md w-full flex items-center bg-white/30 rounded-full px-6 py-3 shadow">
    <input type="checkbox" className="mr-3 h-5 w-5  cursor-pointer" checked={item.completed ? true : false} onChange={()=>{handleCompleted(item.id)}} />
    <span className="flex-grow text-[var(--text)] font-semibold">{item.title.slice(0,16)}</span>
    <button onClick={()=>handleEdit(item.id)} className="ml-2 text-blue-500 hover:text-blue-700 px-2 py-1 rounded focus:outline-none transition">
    <SquarePen />
    </button>
    <button onClick={()=>handleDlete(item.id)} className="ml-2 text-red-500 hover:text-red-700 px-2 py-1 rounded focus:outline-none transition">
    <Trash2 />
    </button>
  </div>
</div>
  )
})}

    </>
  )
}

export default Todo