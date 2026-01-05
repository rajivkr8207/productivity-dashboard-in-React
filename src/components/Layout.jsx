import React from 'react'
import Button from './Button'
import { Outlet, useNavigate } from 'react-router-dom'

const Layout = () => {
    const navigate = useNavigate()
    const todo = 'https://images.unsplash.com/photo-1612742034062-9714e6bd1792?q=80&w=2039&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    // const motivation = 'https://images.unsplash.com/photo-1468971050039-be99497410af?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'

  return (
    <div className='w-full min-h-screen h-auto  flex justify-center items-center bg-contains bg-center bg-fixed py-16'
style={{
  backgroundImage:
    `url(${todo})`,
}}
>
<Button className='absolute top-5 right-5' normal={false} onClick={()=>navigate('/')}>black</Button>
<div className="bg-white/50 backdrop-blur-xl border border-white/50 rounded-3xl lg:p-10 p-3  lg:min-w-2xl lg:w-auto w-full mx-auto flex flex-col items-center gap-4">
<Outlet />
</div>
</div>
  )
}

export default Layout