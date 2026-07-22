import React, { useState } from 'react';
import './Contact.css';

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <div className="contact-hero-container">
        
        {/* Left Content Column */}
        <div className="contact-hero-content">
          <h1>Contact Us</h1>
          <p>
            We're here to listen, support, and collaborate. Whether you want to 
            volunteer, donate, or simply learn more — reach out to us today.
          </p>
        </div>

        {/* Right Image Column */}
        <div className="contact-hero-image-wrapper">
          <div className="contact-hero-image">
            <img 
              src="/images/Contact.jpeg" 
              alt="Intentional Research Action Foundation" 
            />
          </div>
        </div>

      </div>
    </section>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    // Add your submission logic here
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        
        {/* Header Section */}
        <div className="contact-header">
          <h1>Reach Us On</h1>
          <p>Join us for a better life and beautiful future</p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="contact-form-group">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-form-group">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="contact-form-group">
            <textarea
              name="message"
              placeholder="Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="contact-submit-btn">
            <button type="submit">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <>
      <ContactHero />
      <ContactForm />
    </>
  );
};

export default Contact;
