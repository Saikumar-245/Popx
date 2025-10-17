import React from 'react'
import Homepage from './Homepage'
import "./App.css"
import User from './User'
import Account from './Account'
import { BrowserRouter,Route,Routes } from 'react-router-dom'

const App = () => {
  return (
 <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/user' element={<User/>}/>
      <Route path="/account" element={<Account/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App