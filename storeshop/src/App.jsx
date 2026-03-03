import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import NavBar from './Components/NavBar'
import Prducts from './Components/Pages/Prducts'
import Movies from './Components/Movies'
import CardItem from './Components/Pages/CardItem'
import AddProducts from './Components/Pages/AddProducts'

const App = () => {
  return (
    <>
      <div className="app">
        <NavBar />

        <Routes>
          <Route element={<LandingPage />} path='/' />
          <Route element={<Prducts />} path='/products'/>
          <Route element={<CardItem/>} path='/carditems' />
          <Route element={<AddProducts/>} path='/addproducts'/>
        </Routes>

      </div>
      {/* <Movies/> */}
    </>
  )
}

export default App
