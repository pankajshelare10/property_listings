import logo from '../assets/prop-hq.png'
import './Navbar.css'

function Navbar () {
    return (

        <nav className="navbar">
           <div className="logo">
            <img src={logo} alt="" />
           </div>
            <div className='links'>
                <a href="#home">Home</a>
                  <a href="#services">Services</a>
                    <a href="#agents">Agents</a>
                      <a href="#listings">Listings</a>
                        <a href="#contact">Contact</a>
            </div>
        </nav>
    )
}

export default Navbar;