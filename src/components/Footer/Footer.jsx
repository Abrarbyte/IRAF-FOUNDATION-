import "./Footer.css";function Footer()
 {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-left">
          <h2 className="logo">
            IRAF <span></span>
          </h2>

          <p>
            IRAF Foundation is dedicated to creating meaningful change through compassion, empowerment, and collective action.
             Together, we’re building a brighter future for every life we touch.

          </p>

          <div className="social-icons">
            <a href="https://facebook.com/iraf" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
             <a href="https://wa.me/iraf" target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i></a>
            <a href="https://twitter.com/iraf" target="_blank" rel="noopener noreferrer"><i className="fab fa-x-twitter"></i></a>
            <a href="https://linkedin.com/company/iraf" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        {/* Middle Section */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">About us</a></li>
            <li><a href="#">Area ofImpact</a></li>
            <li><a href="#">Our Project</a></li>
            <li><a href="#">Media</a></li>
            <li><a href="#">Donate</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Area of Impact</h4>
          <ul>
            <li><a href="#">Education</a></li>
            <li><a href="#">Health</a></li>
            <li><a href="#">Environment</a></li>
            <li><a href="#"> Development</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          Copyright © {new Date().getFullYear()} IRAF 
        </p>
      </div>
    </footer>
  );
}

export default Footer;