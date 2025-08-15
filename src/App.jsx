import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Chat from './Pages/Chat'
import ProfileUpdate from './Pages/ProfileUpdate'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Login/>}></Route>
      <Route path='/chat' element={<Chat/>}></Route>
      <Route path='/profileUpdate' element={<ProfileUpdate/>}></Route>
    </Routes>
    </>
  )
}

export default App