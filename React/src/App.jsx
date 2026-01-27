import React from 'react'
import Profile from './components/Profile'
import State from './hooks/State'
import Parents from './components/Parents'
import Form from './hooks/Form'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Contact from './pages/Contact'
import About from './pages/About'
import Services from './pages/Service' 
import Navbar from './components/Navbar'  
import Product from './pages/Product'   
import ProductsDetails from './pages/ProductsDetails'


const App = () => {
  return (
    <>
    <Navbar />
    <Routes>
    <Route path='/' Component={Home} />
     <Route path='/about' element={<About />} />
      <Route path='/services' element={<Services />} />
       <Route path='/contact' element={<Contact />} />
       <Route path='/product' element={<Product />  } />
       <Route path='/product/:id' element={<ProductsDetails />} />
    </Routes>
    {/* <div>App</div> */}
    {/* <Parents />
    <State /> */}
    {/* Rendering Profile component */}
    {/* <Profile name="buvana" age={22} skills={["JavaScript", "React", "Node.js"]}/>
    <Form /> */}
    </>
  )
}

export default App
