import React from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector('.navbar');
      if (window.scrollY > 10) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <img src="/logo.png" alt="Emotional " />
      </div>
      <div className={`navbar__links ${menuOpen ? "active" : ""}`}>
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Articles</a>
        <a href="#">About Me</a>
        <a href="#">Cancellations</a>
       
        
      </div>
      <a href="#" className="navbar__button">
        Contact Us
      </a>
      <button
        className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

export default Navbar;




