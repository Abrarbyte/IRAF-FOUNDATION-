import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CollegeTourVideo from "../assets/images/vedio01.mp4";
import "./OurProject.css";

const OurProject = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);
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
      { threshold: 0.12 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const handleVideoPlay = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const handleVideoStateChange = () => {
    if (videoRef.current) {
      setIsVideoPlaying(!videoRef.current.paused);
    }
  };

  const fundAllocation = [
    { label: "Relief & Development Work", percent: 88, color: "#28A745", icon: "🌍" },
    { label: "Fundraising", percent: 8.6, color: "#007BFF", icon: "📣" },
    { label: "Global Citizenship & Advocacy", percent: 2.7, color: "#e67e22", icon: "⚖️" },
    { label: "Governance", percent: 0.5, color: "#8e44ad", icon: "🏛️" },
  ];

  const strategicPlan = [
    { icon: "🎯", title: "Deliver Quality Programmes", text: "Ensuring every initiative meets the highest standards of impact and accountability." },
    { icon: "✨", title: "Inspire Change", text: "Motivating communities, partners, and supporters to take positive, intentional action." },
    { icon: "💰", title: "Generate Quality Funding", text: "Building sustainable funding streams that power long-term programmes and growth." },
    { icon: "👥", title: "Support Our People", text: "Enhancing our culture and investing in the team that makes our mission possible." },
  ];

  return (
    <div className="project-page">

      {/* ===== HERO SECTION ===== */}
      <section className="home-hero">
        <div className="home-hero-overlay" />
        <img
          src="/images/home02.jpeg"
          alt="Intentional Research Action Foundation (IRAF)"
          className="home-hero-bg"
        />
        <div className="home-hero-content">
          <div className="home-hero-badge">Intentional Research Action Foundation (IRAF)</div>
          <h1 className="home-hero-title">
            Intentional Impact for a<br />
            <span className="home-hero-highlight">Just, Sustainable</span><br />
            & Equal World
          </h1>
          <p className="home-hero-quote">
            "It's not how much we give but how much love we put into giving"
          </p>
          <div className="home-hero-btns">
            <Link to="/DONATE" className="home-btn-primary">
              Donate Now ❤️
            </Link>
            <Link to="/AboutUs" className="home-btn-secondary">
              Learn More →
            </Link>
          </div>
        </div>
        <div className="home-hero-scroll-hint">
          <span>↓</span>
        </div>
      </section>

      {/* ===== MISSION / VISION / APPROACH ===== */}
      <section
        className={`project-mvp fade-in-section ${visibleSections["mvp"] ? "visible" : ""}`}
        data-section="mvp"
        ref={(el) => (sectionRefs.current[0] = el)}
      >
        <div className="project-mvp-card">
          <div className="project-mvp-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>To drive lasting Intentional Impact through world-class research, innovation, and evidence-based action that addresses diverse pressing challenges and advances social development.</p>
        </div>
        <div className="project-mvp-card featured">
          <div className="project-mvp-icon">🔭</div>
          <h3>Our Vision</h3>
          <p>To create a sustainable and equitable world by turning challenges into possibilities for shared progress through intentional research and action.</p>
        </div>
        <div className="project-mvp-card">
          <div className="project-mvp-icon">💡</div>
          <h3>Our Approach</h3>
          <p>It began with a simple but broad question: Why does most vital research stay on paper while the world continues facing crises?</p>
        </div>
      </section>

      {/* ===== VIDEO SECTION ===== */}
      <section
        className={`project-video-section fade-in-section ${visibleSections["video"] ? "visible" : ""}`}
        data-section="video"
        ref={(el) => (sectionRefs.current[1] = el)}
      >
        <div className="project-video-label">
          <span className="project-section-label">Watch & Discover</span>
          <h2>Discover Our Campus Life</h2>
          <p>See the real impact of IRAF Foundation's work — the people, the places, and the purpose.</p>
        </div>

        <div className="project-video-wrapper">
          <div className="project-video-frame">
            <video
              ref={videoRef}
              className="project-video"
              onPlay={handleVideoStateChange}
              onPause={handleVideoStateChange}
              controls={isVideoPlaying}
              playsInline
            >
              <source src={CollegeTourVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {!isVideoPlaying && (
              <div className="project-video-overlay" onClick={handleVideoPlay}>
                <div className="project-play-btn">
                  <span>▶</span>
                </div>
                <p className="project-video-tagline">We rise by lifting others...!</p>
              </div>
            )}
          </div>

          <div className="project-video-side">
            <div className="project-video-stat">
              <span className="project-video-stat-num">88%</span>
              <span className="project-video-stat-label">Goes directly to relief work</span>
            </div>
            <div className="project-video-stat">
              <span className="project-video-stat-num">153K+</span>
              <span className="project-video-stat-label">Students impacted</span>
            </div>
            <div className="project-video-stat">
              <span className="project-video-stat-num">1,437</span>
              <span className="project-video-stat-label">Schools reached</span>
            </div>
            <Link to="/DONATE" className="project-donate-btn">
              Support Our Work ❤️
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FUND ALLOCATION ===== */}
      <section
        className={`project-funds fade-in-section ${visibleSections["funds"] ? "visible" : ""}`}
        data-section="funds"
        ref={(el) => (sectionRefs.current[2] = el)}
      >
        <div className="project-funds-header">
          <span className="project-section-label">Transparency</span>
          <h2>How Your Donation Is Used</h2>
          <p>We believe charities must be accountable, transparent, and effective.</p>
        </div>

        <div className="project-funds-grid">
          {fundAllocation.map((item) => (
            <div className="project-fund-card" key={item.label}>
              <div className="project-fund-icon">{item.icon}</div>
              <div className="project-fund-bar-wrap">
                <div
                  className="project-fund-bar"
                  style={{
                    width: visibleSections["funds"] ? `${item.percent}%` : "0%",
                    background: item.color,
                  }}
                />
              </div>
              <div className="project-fund-info">
                <span className="project-fund-percent" style={{ color: item.color }}>
                  {item.percent}%
                </span>
                <span className="project-fund-label">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== STRATEGIC PLAN ===== */}
      <section
        className={`project-strategy fade-in-section ${visibleSections["strategy"] ? "visible" : ""}`}
        data-section="strategy"
        ref={(el) => (sectionRefs.current[3] = el)}
      >
        <div className="project-strategy-header">
          <span className="project-section-label">Our Plan</span>
          <h2>Strategic Priorities</h2>
        </div>
        <div className="project-strategy-grid">
          {strategicPlan.map((item, i) => (
            <div
              className="project-strategy-card"
              key={item.title}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="project-strategy-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CLOSING QUOTE ===== */}
      <section
        className={`project-closing fade-in-section ${visibleSections["closing"] ? "visible" : ""}`}
        data-section="closing"
        ref={(el) => (sectionRefs.current[4] = el)}
      >
        <blockquote>
          Intentional by nature — at IRAF, our team works with purpose and precision.
          <br />
          <em>We don't wait for change. We plan it, act on it, and make it last.</em>
        </blockquote>
        <div className="project-closing-btns">
          <Link to="/Media" className="project-btn-outline">
            📰 Media
          </Link>
          <Link to="/DONATE" className="project-btn-filled">
            ❤️ Donate Now
          </Link>
        </div>
      </section>

    </div>
  );
};

export default OurProject;
