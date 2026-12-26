import React from 'react'
import Home from './Pages/Home'
import Login from './Pages/Login'
import { Routes,Route } from 'react-router-dom';

const App = () => {
  return (
   <>
   <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>} />
   </Routes>
   </>
  )
}

export default App
