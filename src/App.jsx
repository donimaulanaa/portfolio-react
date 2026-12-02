import React, { useEffect } from 'react'
import './index.css'
import Navbar from './components/Navbar.jsx'
import Home from './sections/Home'
import About from './sections/About'
import Portfolio from './sections/Portfolio'
import Contact from './sections/Contact'
import Footer from './components/Footer'
import AOS from'aos';
import '../node_modules/aos/dist/aos.css'


const App = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false, mirror:true, offset: 80 });
  
    AOS.refresh();
  }, []
)
  return (
    <>
      <Navbar/>
      <main className='min-h-screen w-full bg-[#e4daca]'>
        <Home/>
        <About/>
        <Portfolio/>
        <Contact/>
      </main>
      <Footer/>
    </>
  )
}

export default App