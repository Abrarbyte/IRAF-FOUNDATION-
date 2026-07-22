import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./News.css";

const News = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({
              ...prev,
              [entry.target.dataset.section]: true,
            }));
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const newsStories = [
    {
      id: 1,
      region: "Gaza",
      title: "Delivering a Lifeline to Displaced Families",
      description: "Since the conflict began in Gaza, IRAF Foundation and partner organizations have faced significant barriers to delivering support, yet we didn't stop looking for solutions. We partnered with local organizations to distribute clean water and essential supplies to encampments of people forced from their homes.",
      images: ["/images/gaza01.jpg", "/images/gaza02.png"],
      icon: "🏜️",
      color: "#e74c3c",
    },
    {
      id: 2,
      region: "Ukraine",
      title: "Rebuilding Futures with Sustained Support",
      description: "From the start of the full-scale war in Ukraine, IRAF Foundation has worked with local partners to provide aid to families trapped in or fleeing active conflict zones. Working with organizations who know their communities best ensures our support is shaped around real needs.",
      images: ["/images/ucrane01.png", "/images/ucrane02.png"],
      icon: "🌍",
      color: "#3498db",
    },
  ];

  const impactStats = [
    { number: "2.5M+", label: "People Reached", icon: "👥" },
    { number: "15+", label: "Countries Active", icon: "🌐" },
    { number: "$50M+", label: "Aid Distributed", icon: "💚" },
    { number: "500+", label: "Local Partners", icon: "🤝" },
  ];

  return (
    <div className="news-page">

      {/* ===== HERO SECTION ===== */}
      <section 
        className={`news-hero fade-in-section ${visibleSections["hero"] ? "visible" : ""}`}
        data-section="hero"
        ref={(el) => (sectionRefs.current[0] = el)}
      >
        <div className="news-hero-bg">
          <div className="news-hero-overlay" />
        </div>
        <div className="news-hero-content">
          <span className="news-hero-badge">Latest Updates</span>
          <h1>After a Year of Uncertainty,<br />What's Next is Up to All of Us</h1>
          <p>
            For communities across the world, 2025 has been a year like no other. 
            Ongoing conflict has displaced millions and driven extreme hunger.
          </p>
          <div className="news-hero-cta">
            <Link to="/DONATE" className="news-btn-primary">Donate Now</Link>
            <a href="https://youtu.be/ECW-tjjy7b4" target="_blank" rel="noopener noreferrer" className="news-btn-secondary">
              ▶ Watch Video
            </a>
          </div>
        </div>
        <div className="news-hero-scroll">
          <span>Scroll to explore</span>
          <div className="news-scroll-arrow">↓</div>
        </div>
      </section>

      {/* ===== IMPACT STATS ===== */}
      <section 
        className={`news-stats fade-in-section ${visibleSections["stats"] ? "visible" : ""}`}
        data-section="stats"
        ref={(el) => (sectionRefs.current[1] = el)}
      >
        <div className="news-stats-grid">
          {impactStats.map((stat, i) => (
            <div 
              className="news-stat-card" 
              key={stat.label}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="news-stat-icon">{stat.icon}</span>
              <span className="news-stat-number">{stat.number}</span>
              <span className="news-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===== GAZA STORY ===== */}
      <section 
        className={`news-story fade-in-section ${visibleSections["gaza"] ? "visible" : ""}`}
        data-section="gaza"
        ref={(el) => (sectionRefs.current[2] = el)}
      >
        <div className="news-story-header">
          <div className="news-region-badge" style={{ background: newsStories[0].color }}>
            {newsStories[0].icon} {newsStories[0].region}
          </div>
          <h2>{newsStories[0].title}</h2>
          <p className="news-story-desc">{newsStories[0].description}</p>
        </div>
        
        <div className="news-gallery">
          {newsStories[0].images.map((img, i) => (
            <div 
              className="news-gallery-item" 
              key={i}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <img src={img} alt={`Gaza crisis ${i + 1}`} />
              <div className="news-gallery-overlay">
                <span>View Image</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== QUOTE BANNER ===== */}
      <section 
        className={`news-quote fade-in-section ${visibleSections["quote"] ? "visible" : ""}`}
        data-section="quote"
        ref={(el) => (sectionRefs.current[3] = el)}
      >
        <blockquote>
          "IRAF Foundation has invested in local preparedness because we know that 
          when communities lead, both response and recovery happen faster and more equitably."
        </blockquote>
      </section>

      {/* ===== UKRAINE STORY ===== */}
      <section 
        className={`news-story alt-bg fade-in-section ${visibleSections["ukraine"] ? "visible" : ""}`}
        data-section="ukraine"
        ref={(el) => (sectionRefs.current[4] = el)}
      >
        <div className="news-story-header">
          <div className="news-region-badge" style={{ background: newsStories[1].color }}>
            {newsStories[1].icon} {newsStories[1].region}
          </div>
          <h2>{newsStories[1].title}</h2>
          <p className="news-story-desc">{newsStories[1].description}</p>
        </div>
        
        <div className="news-gallery">
          {newsStories[1].images.map((img, i) => (
            <div 
              className="news-gallery-item" 
              key={i}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <img src={img} alt={`Ukraine crisis ${i + 1}`} />
              <div className="news-gallery-overlay">
                <span>View Image</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== MISSION SECTION ===== */}
      <section 
        className={`news-mission fade-in-section ${visibleSections["mission"] ? "visible" : ""}`}
        data-section="mission"
        ref={(el) => (sectionRefs.current[5] = el)}
      >
        <div className="news-mission-content">
          <h2>What's Next: Uniting to Help Communities Persist</h2>
          <p>
            While IRAF Foundation's programming has made a meaningful impact on the lives 
            of millions of people this past year, significant funding cuts have stopped us 
            from delivering lifesaving assistance to those facing peril and crisis every day.
          </p>
          <div className="news-mission-image">
            <img src="/images/our_mission.png" alt="Intentional Research Action Foundation (IRAF) Mission" />
            <div className="news-mission-overlay" />
          </div>
          <h3>We work alongside communities to build a more resilient, inclusive future for everyone to share.</h3>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section 
        className={`news-cta fade-in-section ${visibleSections["cta"] ? "visible" : ""}`}
        data-section="cta"
        ref={(el) => (sectionRefs.current[6] = el)}
      >
        <div className="news-cta-content">
          <h2>Together, We Can Make a Difference</h2>
          <p>Intentional Research Action Foundation (IRAF) is dedicated to creating meaningful change through compassion, empowerment, and collective action.</p>
          <div className="news-cta-buttons">
            <Link to="/DONATE" className="news-cta-donate">
              💝 Donate Now
            </Link>
            <Link to="/Media" className="news-cta-media">
              📰 More Stories
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default News;
