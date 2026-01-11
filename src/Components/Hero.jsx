import { useState, useEffect } from 'react'
import './Hero.css'
import HeroImage from '../assets/HeroImages/new-banner.jpg'
import Logo from '../assets/HeroImages/logo-2.png'
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLock,
  FaSearch,
  FaWhatsapp,
  FaBars,
  FaTimes
} from 'react-icons/fa'

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    setIsDropdownOpen(false)
  }

  const toggleDropdown = (e) => {
    e.preventDefault()
    setIsDropdownOpen(!isDropdownOpen)
  }

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setIsDropdownOpen(false)
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <div className="hero">

      <img src={HeroImage} alt="Hero" className="hero-img" loading="eager" />

      <div className="hero-overlay">

        <div className="top-header">
          <div className="top-left">
            <span><FaPhoneAlt /> +92 300 1234567</span>
            <span><FaEnvelope /> info@email.com</span>
          </div>

          <div className="top-right">
            <span><FaFacebookF /></span>
            <span><FaTwitter /></span>
            <span><FaInstagram /></span>
            <span><FaLock /> Login</span>
          </div>
        </div>

        <div className="main-header">
          <div className="logo">
            <img src={Logo} alt="Logo" loading="eager" />
          </div>

          <button 
            className={`mobile-menu-toggle ${isMenuOpen ? 'hidden' : ''}`}
            onClick={toggleMenu} 
            aria-label="Toggle menu" 
            aria-expanded={isMenuOpen}
            type="button"
          >
            <FaBars />
          </button>

          {isMenuOpen && (
            <div className="menu-backdrop" onClick={closeMenu} aria-hidden="true" />
          )}

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            <button 
              className="mobile-menu-close" 
              onClick={closeMenu}
              aria-label="Close menu"
              type="button"
            >
              <FaTimes />
            </button>
            <ul onClick={closeMenu}>
              <li><a href="#home">Home</a></li>
              <li><a href="#destinations">Destinations</a></li>
              <li><a href="#packages">Packages</a></li>
              <li className={`dropdown ${isDropdownOpen ? 'active' : ''}`}>
                <span onClick={toggleDropdown}>Honeymoon Tours</span>
                <ul className={`dropdown-menu ${isDropdownOpen ? 'dropdown-open' : ''}`}>
                  <li><a href="#economics" onClick={closeMenu}>Economics</a></li>
                  <li><a href="#standard" onClick={closeMenu}>Standard</a></li>
                  <li><a href="#luxury" onClick={closeMenu}>Luxury</a></li>
                </ul>
              </li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li className="search-icon"><button type="button" aria-label="Search"><FaSearch /></button></li>
            </ul>
          </nav>
        </div>

        {/* ===== MAIN CONTENT ===== */}
        <div className="content">
          <h3>OPEN YOUR EYES</h3>
          <h1>SHANGRI LA</h1>
          <h2>The Hidden World</h2>

          <div className="buttons">
            <button className="call-btn"><FaPhoneAlt /> Call Now</button>
            <button className="whatsapp-btn"><FaWhatsapp /> Whatsapp</button>
          </div>
        </div>

      </div>

    </div>
  )
}   

export default Hero
