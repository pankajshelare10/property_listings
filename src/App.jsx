import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import PropertyListings from './components/PropertyListings'
import Agents from './components/Agents'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'

function App () {
  return (

    <div>
      <Navbar/>
      <Hero />
      <Services />
      <PropertyListings />
      <Agents />
      <Contact/>
      <Footer />
    </div>
  )
}

export default App;