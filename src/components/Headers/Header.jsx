// / src/components/Header/Header.jsx
import React, { useState } from "react"; // Import useState
import { Link } from "react-router-dom";
import "./Header.css";
// Import the logo from src/assets/images
import logo from "../../assets/images/IRAF05.png";  


function Header({ user, onLogout }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false); // State to control drawer visibility
  const [isAboutDrawerOpen, setIsAboutDrawerOpen] = useState(false);
  const [isImpactDrawerOpen, setIsImpactDrawerOpen] = useState(false);
  const [isMediaDrawerOpen, setIsMediaDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };
  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setIsAboutDrawerOpen(false);
    setIsImpactDrawerOpen(false);
    setIsMediaDrawerOpen(false);
  };
  const toggleAboutDrawer = () => {
    setIsAboutDrawerOpen(!isAboutDrawerOpen);
  };
  const toggleImpactDrawer = () => {
    setIsImpactDrawerOpen(!isImpactDrawerOpen);
  };
  const toggleMediaDrawer = () => {
    setIsMediaDrawerOpen(!isMediaDrawerOpen);
  };
  return (
    <header className="main-header">
      {" "}
      <div className="college-name">
        <Link to="/" className="logo-link">
          <img
            src={logo}   // ✅ use the imported variable here
            alt="Intentional Research Action Foundation (IRAF) Logo"
            className="logo-img"
          />
          <span className="foundation-name"></span>
        </Link>
      </div>

      <nav className="navbar desktop-nav">

        <Link to="/" className="nav-item">
          Home
        </Link>

        <div className="dropdown">
          <Link to="/AboutUs" className="nav-item dropbtn">
            About Us
          </Link>
          <div className="dropdown-content">
            <Link to="/IntroductionToIRAF" className="dropdown-item">
              Introduction To IRAF
            </Link>
            <Link to="/OurMission" className="dropdown-item">
              Our Mission
            </Link>
            <Link to="/OurVisionAndStory" className="dropdown-item">
              Our Vision & Story
            </Link>
            <Link to="/OurPeople" className="dropdown-item">
              Our People
            </Link>
            <Link to="/OurStretegicValues" className="dropdown-item">
              Our Strategic Values
            </Link>
            <Link to="/CertificatesLicense" className="dropdown-item">
              Certificates & License
            </Link>
            <Link to="/Contact" className="dropdown-item">
              Contact
            </Link>
          </div>
        </div>

        <div className="dropdown">
          <Link to="/AreasOfImpact" className="nav-item dropbtn">
            Areas of Impact
          </Link>
          <div className="dropdown-content">
             <Link to="/Education" className="dropdown-item">
              Education
            </Link>
            <Link to="/Health" className="dropdown-item">
              Health
            </Link>
            <Link to="/Environment" className="dropdown-item">
              Environment
            </Link>
            <Link to="/Development" className="dropdown-item">
              Development
            </Link>
           
          </div>
        </div>
        <Link to="/OurProject" className="nav-item">
          Our Project
        </Link>
        <div className="dropdown">
          <Link to="/Media" className="nav-item dropbtn">
            Media
          </Link>
          <div className="dropdown-content">
            <Link to="/Blog" className="dropdown-item">
              Blog
            </Link>
            <Link to="/News" className="dropdown-item">
              News
            </Link>
            <Link to="/Publications" className="dropdown-item">
              Publications
            </Link>
          </div>
        </div>
        <Link to="/DONATE" className="nav-item btn primary-btn">
          DONATE ❤️!
        </Link>
        {!user && (
          <>
            <Link to="/login" className="nav-item">
              Login
            </Link>
            <Link to="/signup" className="nav-item">
              Sign Up
            </Link>
          </>
        )}
        {user && (
          <button className="nav-item logout-btn" onClick={onLogout}>
            👤 {user.name} | Logout
          </button>
        )}
      </nav>
      <button className="hamburger-menu" onClick={toggleDrawer}>
        <span className="hamburger-icon"></span>
        <span className="hamburger-icon"></span>
        <span className="hamburger-icon"></span>
      </button>
      <nav className={`drawer-nav ${isDrawerOpen ? "open" : ""}`}>
        <button className="close-drawer-btn" onClick={toggleDrawer}>
          ❌
        </button>
        <Link to="/" className="nav-item" onClick={closeDrawer}>
          Home
        </Link>
        <div className={`drawer-dropdown ${isAboutDrawerOpen ? "open" : ""}`}>
          <span className="drawer-dropdown-title" onClick={toggleAboutDrawer}>
            About Us ▾
          </span>
          <div className="drawer-dropdown-content">
            <Link to="/AboutUs" className="nav-item" onClick={closeDrawer}>
              About Us Main
            </Link>
            <Link to="/IntroductionToIRAF" className="nav-item" onClick={closeDrawer}>
              Introduction To IRAF
            </Link>
            <Link to="/OurMission" className="nav-item" onClick={closeDrawer}>
              Our Mission
            </Link>
            <Link to="/OurVisionAndStory" className="nav-item" onClick={closeDrawer}>
              Our Vision & Story
            </Link>
            <Link to="/OurPeople" className="nav-item" onClick={closeDrawer}>
              Our People
            </Link>
            <Link to="/OurStretegicValues" className="nav-item" onClick={closeDrawer}>
              Our Strategic Values
            </Link>
            <Link to="/CertificatesLicense" className="nav-item" onClick={closeDrawer}>
              Certificates & License
            </Link>
            <Link to="/Contact" className="nav-item" onClick={closeDrawer}>
              Contact
            </Link>
          </div>
        </div>
        <div className={`drawer-dropdown ${isImpactDrawerOpen ? "open" : ""}`}>
          <span className="drawer-dropdown-title" onClick={toggleImpactDrawer}>
            Areas of Impact ▾
          </span>
          <div className="drawer-dropdown-content">
            <Link to="/AreasOfImpact" className="nav-item" onClick={closeDrawer}>
              Areas of Impact Main
            </Link>
            <Link to="/Health" className="nav-item" onClick={closeDrawer}>
              Health
            </Link>
            <Link to="/Environment" className="nav-item" onClick={closeDrawer}>
              Environment
            </Link>
            <Link to="/Development" className="nav-item" onClick={closeDrawer}>
              Development
            </Link>
            <Link to="/Education" className="nav-item" onClick={closeDrawer}>
              Education
            </Link>
          </div>
        </div>
        <Link to="/OurProject" className="nav-item" onClick={closeDrawer}>
          Our Project
        </Link>
        <div className={`drawer-dropdown ${isMediaDrawerOpen ? "open" : ""}`}>
          <span className="drawer-dropdown-title" onClick={toggleMediaDrawer}>
            Media ▾
          </span>
          <div className="drawer-dropdown-content">
            <Link to="/Media" className="nav-item" onClick={closeDrawer}>
              Media Main
            </Link>
            <Link to="/Blog" className="nav-item" onClick={closeDrawer}>
              Blog
            </Link>
            <Link to="/News" className="nav-item" onClick={closeDrawer}>
              News
            </Link>
            <Link to="/Publications" className="nav-item" onClick={closeDrawer}>
              Publications
            </Link>
          </div>
        </div>
        <Link
          to="/DONATE"
          className="nav-item btn primary-btn"
          onClick={closeDrawer}
        >
          DONATE ❤️!
        </Link>
        {!user && (
          <>
            <Link to="/login" className="nav-item" onClick={closeDrawer}>
              Login
            </Link>
            <Link to="/signup" className="nav-item" onClick={closeDrawer}>
              Sign Up
            </Link>
          </>
        )}
        {user && (
          <button className="nav-item logout-btn" onClick={() => { onLogout(); closeDrawer(); }}>
            👤 {user.name} | Logout
          </button>
        )}
      </nav>
      {isDrawerOpen && (
        <div className="drawer-overlay" onClick={toggleDrawer}></div>
      )}
    </header>
  );
}
export default Header;