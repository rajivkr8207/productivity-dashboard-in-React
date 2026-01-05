import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Todo from './pages/Todo'
import Pomodoro from './pages/Pomodoro'
import Dailyplainer from './pages/Dailyplainer'
import Motivation from './pages/Motivation'
import Home from './pages/Home'
import Layout from './components/Layout'

const App = () => {
  return (
    <>
    <Routes>
    <Route path="/" element={<Home />} />
    <Route  element={<Layout />}>
      <Route path="/todo" element={<Todo />} />
      <Route path="/pomodoro" element={<Pomodoro />} />
      <Route path="/dailyplainer" element={<Dailyplainer />} />
      <Route path="/motivation" element={<Motivation />} />
    </Route>
    </Routes>
    </>
  )
}

export default App