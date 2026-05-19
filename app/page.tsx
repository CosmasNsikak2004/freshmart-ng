'use client'
import Navbar from '../components/layout/Navbar'
import Hero from '../components/sections/Hero'
import Categories from '../components/sections/Categories'
import Products from '../components/sections/Products'
import WhyUs from '../components/sections/WhyUs'
import Offers from '../components/sections/Offers'
import Testimonials from '../components/sections/Testimonials'
import CTA from '../components/sections/CTA'
import Footer from '../components/layout/Footer'
import CartDrawer from '../components/layout/CartDrawer'
import WhatsAppFloat from '../components/ui/WhatsAppFloat'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Products />
      <WhyUs />
      <Offers />
      <Testimonials />
      <CTA />
      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
    </>
  )
}
