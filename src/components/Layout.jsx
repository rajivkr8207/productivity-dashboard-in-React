import React from 'react'
import Button from './Button'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronLeft } from 'lucide-react'

const Layout = () => {
    const navigate = useNavigate()
    const location = useLocation()


    const dynamicimg = [
        {
            name:'todo',
            path:'/todo',
            piclink: 'https://images.unsplash.com/photo-1612742034062-9714e6bd1792?q=80&w=2039&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name: 'motivation',
            path:'/motivation',
            piclink: 'https://images.unsplash.com/photo-1468971050039-be99497410af?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name:"daily plainer",
            path:'/dailyplainer',
            piclink: 'https://images.unsplash.com/photo-1480497490787-505ec076689f?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        {
            name:"pomodoro timer",
            path:'/pomodoro',
            piclink: 'https://images.unsplash.com/photo-1499377193864-82682aefed04?q=80&w=1482&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
    ]

    const daypic = dynamicimg.filter((item)=>{
        return item.path == location.pathname 
    })
   


  return (
    <div className='w-full min-h-screen h-auto  flex justify-center items-center bg-contains bg-cover bg-fixed py-25'
style={{
  backgroundImage:
    `url(${daypic[0].piclink})`,
}}
>
    <div className='w-full absolute top-0 left-0 py-3 px-6 flex items-center justify-between bg-[var(--primary-bg)]/30 backdrop-blur-lg border-b border-[var(--text)]'>
<p className='text-3xl font-semibold capitalize'>{daypic[0].name} app</p>
<Button  className='flex' normal={false} onClick={()=>navigate('/')}><ChevronLeft />black</Button>
    </div>
<div className="bg-[var(--primary-bg)]/20 backdrop-blur-sm border border-white/80 rounded-3xl lg:p-10 p-3  lg:min-w-2xl lg:w-auto w-full mx-auto flex flex-col items-center gap-4">
<Outlet />
</div>
</div>
  )
}

export default Layout