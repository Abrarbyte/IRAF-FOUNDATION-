import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OurMission.css';

const missionData = {
  heroTitle: "Our Mission",
  heroSubtitle: "We are rigorous. We are independent. We are collaborative.",
  tagline: "And we focus on the real world, not just theory.",
  description: "The Intentional Research Action Foundation (IRAF) is dedicated to creating sustainable solutions for communities in need worldwide. We believe in empowerment through education, healthcare, and development initiatives that transform lives.",
  coreValues: [
    {
      id: 1,
      icon: "🎯",
      title: "Impact-Driven",
      description: "We focus on measurable outcomes that create lasting change in the communities we serve.",
      image: "/images/impact01.jpg"
    },
    {
      id: 2,
      icon: "🤝",
      title: "Collaboration",
      description: "We work alongside local partners and communities to ensure sustainable solutions.",
      image: "/images/collaboration.png"
    },
    {
      id: 3,
      icon: "🔬",
      title: "Research-Based",
      description: "Our programs are built on rigorous research and evidence-based methodologies.",
      image: "/images/Research.jpg"
    },
    {
      id: 4,
      icon: "💡",
      title: "Innovation",
      description: "We embrace creative approaches to solve complex humanitarian challenges.",
      image: "/images/Innovation.webp"
    }
  ],
  pillars: [
    {
      title: "Education",
      description: "Providing quality education and vocational training to empower youth and adults.",
      image: "/images/students-studying.jpg",
      path: "/Education"
    },
    {
      title: "Healthcare",
      description: "Delivering essential medical services and health awareness programs.",
      image: "/images/health.avif",
      path: "/Health"
    },
    {
      title: "Emergency Relief",
      description: "Rapid response to crises with food, shelter, and essential supplies.",
      image: "/images/relief.png",
      path: "/EmergencyRelief"
    },
    {
      title: "Sustainable Development",
      description: "Building infrastructure and creating economic opportunities.",
      image: "/images/sustandable.jpg",
      path: "/SustainableDevelopment"
    }
  ],
  stats: [
    { number: "50+", label: "Countries Served" },
    { number: "1M+", label: "Lives Impacted" },
    { number: "200+", label: "Projects Completed" },
    { number: "5000+", label: "Volunteers Worldwide" }
  ]
};

const OurMission = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activePillar, setActivePillar] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleLearnMore = (path) => {
    navigate(path);
  };

  return (
    <div className="mission-page">
      {/* Hero Section */}
      <section className={`mission-hero ${isVisible ? 'visible' : ''}`}>
        <div className="hero-background">
          <img src="/images/our_mission.png" alt="Our Mission Hero" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">{missionData.heroTitle}</h1>
          <p className="hero-subtitle">{missionData.heroSubtitle}</p>
          <p className="hero-tagline">{missionData.tagline}</p>
        </div>
        <div className="scroll-indicator">
          <span>↓</span>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="mission-intro">
        <div className="container">
          <div className="intro-content">
            <h2 className="section-title">Why We Exist</h2>
            <p className="intro-text">{missionData.description}</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mission-stats">
        <div className="container">
          <div className="stats-grid">
            {missionData.stats.map((stat, index) => (
              <div 
                key={index} 
                className="stat-item"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="mission-values">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            {missionData.coreValues.map((value, index) => (
              <div 
                key={value.id} 
                className="value-card"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="value-image">
                  <img src={value.image} alt={value.title} />
                </div>
                <div className="value-content">
                  <span className="value-icon">{value.icon}</span>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Pillars Section */}
      <section className="mission-pillars">
        <div className="container">
          <h2 className="section-title">Our Focus Areas</h2>
          <div className="pillars-container">
            <div className="pillars-nav">
              {missionData.pillars.map((pillar, index) => (
                <button
                  key={index}
                  className={`pillar-btn ${activePillar === index ? 'active' : ''}`}
                  onClick={() => setActivePillar(index)}
                >
                  <span className="pillar-icon">
                    {index === 0 ? '📚' : index === 1 ? '🏥' : index === 2 ? '🚨' : '🌱'}
                  </span>
                  <span className="pillar-name">{pillar.title}</span>
                </button>
              ))}
            </div>
            <div className="pillar-content">
              <div className="pillar-image">
                <img 
                  src={missionData.pillars[activePillar].image} 
                  alt={missionData.pillars[activePillar].title}
                />
              </div>
              <div className="pillar-info">
                <h3>{missionData.pillars[activePillar].title}</h3>
                <p>{missionData.pillars[activePillar].description}</p>
                <button 
                  className="learn-more-btn"
                  onClick={() => handleLearnMore(missionData.pillars[activePillar].path)}
                >
                  Learn More →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mission-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Us in Making a Difference</h2>
            <p>Together, we can build a better world for those in need.</p>
            <div className="cta-buttons">
              <button className="cta-primary">Donate Now</button>
              <button className="cta-secondary">Get Involved</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurMission;
