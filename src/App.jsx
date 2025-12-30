import React from 'react'
import { Route, Routes } from 'react-router'



import Home from './pages/Home'
import Dashboard from './components/Dashboard'
import Form from './pages/Form'



const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/form' element={<Form/>} />
      </Routes>
    </>
  )
}

export default App
