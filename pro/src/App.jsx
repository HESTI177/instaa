import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './App.css'
import Navbarr from './components/Navbarr'
import Space from './components/Space'
import Profile from './components/Profile'
import Login from './components/Login'
import Signup from './components/Signup'
import Password from './components/Password'

function App() {
  return (

 <Router>
   <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/sign' element={<Signup/>}/>
      <Route path='/pass' element={<Password/>}/>

      <Route element={<Navbarr/>}>
          <Route path="/space" element={<Space />} />
          <Route path="/profile" element={<Profile />} />
      </Route>
      
      </Routes>
</Router>  

  
  )
}

export default App
