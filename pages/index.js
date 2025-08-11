import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Gallery from '@/components/Gallery'
import Hero from '@/components/Hero'
import Menu from '@/components/Menu'
import Navbar from '@/components/Navbar'
import Services from '@/components/Services'
import React from 'react'

export default function Home() {
  return (
   <>
    <Navbar />
    <Hero />
    <About />  
<Menu />
<Gallery />
    <Services />
    <Contact />
    <Footer />
   </>
  )
}
