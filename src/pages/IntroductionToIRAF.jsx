import React, { useEffect, useRef, useState } from "react";
import "./IntroductionToIRAF.css";

const IntroductionToIRAF = () => {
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

  const pillars = [
    {
      icon: "🔬",
      title: "Rigorous Research",
      text: "World-class research and rigorous data guide every programme, initiative, and policy we develop.",
    },
    {
      icon: "💡",
      title: "Innovation",
      text: "We turn research, data, and innovation into practical solutions that improve lives and protect our planet.",
    },
    {
      icon: "🤝",
      title: "Collaboration",
      text: "We work alongside researchers, scientists, policy-makers, governments, practitioners, and community leaders.",
    },
    {
      icon: "🎯",
      title: "Intentional Action",
      text: "Intentionality means bridging thought and action — transforming belief, desire, skill, and awareness into purposeful work.",
    },
  ];

  return (
    <div className="intro-page">

      {/* ===== HERO SECTION ===== */}
      <section className="intro-hero">
        <div className="intro-hero-overlay" />
        <img
          src="/images/Intro01.png"
          alt="Intentional Research Action Foundation (IRAF)"
          className="intro-hero-bg"
        />
        <div className="intro-hero-content">
          <div className="intro-hero-badge">Est. Intentional Research Action Foundation (IRAF)</div>
          <h1 className="intro-hero-title">
            Intentional Research<br />Action Foundation
          </h1>
          <p className="intro-hero-subtitle">
            Bridging thought and action — turning evidence into impact.
          </p>
          <a href="#intro-about" className="intro-hero-cta">
            Discover Our Story ↓
          </a>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section
        id="intro-about"
        className={`intro-about fade-in-section ${visibleSections["about"] ? "visible" : ""}`}
        data-section="about"
        ref={(el) => (sectionRefs.current[0] = el)}
      >
        <div className="intro-about-image">
          <img src="/images/home01.jpeg" alt="Intentional Research Action Foundation (IRAF) Team" />
          <div className="intro-about-image-badge">
            <span>🌍</span>
            <p>Global Impact</p>
          </div>
        </div>
        <div className="intro-about-text">
          <span className="intro-section-label">Who We Are</span>
          <h2>When Good Hearts Meet Informed Minds</h2>
          <p>
            At IRAF, intentionality means more than a word — it means bridging
            thought and action, transforming belief, desire, skill, and awareness
            into purposeful, evidence-based work that serves humanity and the
            planet.
          </p>
          <p>
            We believe that when good hearts meet informed minds, knowledge can
            change lives. IRAF works to turn research, data, and innovation into
            practical solutions — improving lives, supporting communities, and
            protecting our planet.
          </p>
          <p>
            We are a purpose-driven organisation committed to using world-class
            research and rigorous data to guide programmes, initiatives, and
            policies that stand the test of time.
          </p>
        </div>
      </section>

      {/* ===== PILLARS SECTION ===== */}
      <section
        className={`intro-pillars fade-in-section ${visibleSections["pillars"] ? "visible" : ""}`}
        data-section="pillars"
        ref={(el) => (sectionRefs.current[1] = el)}
      >
        <div className="intro-pillars-header">
          <span className="intro-section-label">Our Foundation</span>
          <h2>The Four Pillars of IRAF</h2>
        </div>
        <div className="intro-pillars-grid">
          {pillars.map((pillar, i) => (
            <div
              className="intro-pillar-card"
              key={pillar.title}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="intro-pillar-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== QUOTE BANNER ===== */}
      <section
        className={`intro-quote-banner fade-in-section ${visibleSections["quote"] ? "visible" : ""}`}
        data-section="quote"
        ref={(el) => (sectionRefs.current[2] = el)}
      >
        <div className="intro-quote-inner">
          <span className="intro-quote-mark">"</span>
          <blockquote>
            At IRAF, Intentional Impact is not just what we do —<br />
            <em>it's how we think, how we work, and why we act.</em>
          </blockquote>
          <span className="intro-quote-mark closing">"</span>
        </div>
      </section>

      {/* ===== PARTNERS SECTION ===== */}
      <section
        className={`intro-partners fade-in-section ${visibleSections["partners"] ? "visible" : ""}`}
        data-section="partners"
        ref={(el) => (sectionRefs.current[3] = el)}
      >
        <div className="intro-partners-text">
          <span className="intro-section-label">Our Network</span>
          <h2>Together, We Act With Purpose</h2>
          <p>
            We work alongside partners who share our intention: researchers and
            scientists, policy-makers and governments, practitioners and funders,
            community leaders and organisations.
          </p>
          <p>
            Together, we act intentionally and with purpose — because the
            challenges facing our world require collective, evidence-based action.
          </p>
          <div className="intro-partners-tags">
            {["Researchers", "Scientists", "Governments", "Funders", "Communities", "NGOs", "Policy-Makers"].map(
              (tag) => (
                <span className="intro-tag" key={tag}>
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
        <div className="intro-partners-image">
          <img src="/images/Intro03.png" alt="Intentional Research Action Foundation (IRAF) Partners" />
        </div>
      </section>

    </div>
  );
};

export default IntroductionToIRAF;
