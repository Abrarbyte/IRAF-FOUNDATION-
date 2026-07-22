import React, { useEffect, useState } from "react";
import "./DeveloperInfoPopup.css";

function DeveloperInfoPopup({ show, onClose, studentName, studentPhotoUrl, uniqueMessage }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (show) {
      setTimeout(() => setIsVisible(true), 10);
    } else {
      setIsVisible(false);
    }
  }, [show]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  if (!show && !isVisible) {
    return null;
  }

  return (
    <div 
      className={`dev-popup-overlay ${isVisible && !isClosing ? 'active' : ''}`}
      onClick={handleClose}
    >
      <div 
        className={`dev-popup-content ${isVisible && !isClosing ? 'active' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="dev-close-btn" onClick={handleClose}>
          <span>×</span>
        </button>

        <div className="dev-popup-header">
          <div className="dev-popup-icon">🏛️</div>
          <span className="dev-popup-badge">Welcome To</span>
        </div>

        <div className="dev-popup-logo">
          <img src={studentPhotoUrl} alt="Intentional Research Action Foundation (IRAF)" />
        </div>

        <h2 className="dev-popup-title">{studentName}</h2>
        
        <p className="dev-popup-message">{uniqueMessage}</p>

        <div className="dev-popup-stats">
          <div className="dev-stat">
            <span className="dev-stat-num">153K+</span>
            <span className="dev-stat-label">Students</span>
          </div>
          <div className="dev-stat-divider" />
          <div className="dev-stat">
            <span className="dev-stat-num">1,437</span>
            <span className="dev-stat-label">Schools</span>
          </div>
          <div className="dev-stat-divider" />
          <div className="dev-stat">
            <span className="dev-stat-num">15+</span>
            <span className="dev-stat-label">Countries</span>
          </div>
        </div>

        <button className="dev-join-btn" onClick={handleClose}>
          🤝 Join Our Movement
        </button>

        <p className="dev-popup-footer">
          Made with ❤️ for a better world
        </p>
      </div>
    </div>
  );
}

export default DeveloperInfoPopup;
