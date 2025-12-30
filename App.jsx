import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './components/Home'
import Products from './components/Products'
import NewArrivals from './components/NewArrivals'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  // const [count, setCount] = useState(0)

  return (
   <div>

    <BrowserRouter>
      <Navbar />
     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/new" element={<NewArrivals />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      
     <Footer/>
    </BrowserRouter>
   </div>
    
      
  )
}

export default App
