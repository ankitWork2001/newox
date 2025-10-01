import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../home/Home'
import Contact from '../contact/Contact'

const AllRoutes = () => {
  return (
    <div>
      <Routes>
      <Route path='/' element={<Home/>}>
      <Route path='/contact' element={<Contact/>}/>
      </Route>
    </Routes>
    </div>
  )
}

export default AllRoutes
