import { Link } from "react-router-dom";
import React from "react";

const AboutUs = () => {
  const aboutSections = [
    {
      title: "Introduction To IRAF",
      path: "/IntroductionToIRAF",
      icon: "🏛️",
      description:
        "Learn about the founding principles, history, and core identity of the Intentional Research Action Foundation (IRAF).",
    },
    {
      title: "Our Mission",
      path: "/OurMission",
      icon: "🎯",
      description:
        "Discover the mission that drives Intentional Research Action Foundation (IRAF) to create meaningful change worldwide.",
    },
    {
      title: "Our Vision",
      path: "/OurVision",
      icon: "🔭",
      description:
        "Explore the long-term vision guiding Intentional Research Action Foundation (IRAF) toward a better, more equitable world.",
    },
    {
      title: "Our Story",
      path: "/OurStory",
      icon: "📖",
      description:
        "Read the story of how Intentional Research Action Foundation (IRAF) was born and the journey that shaped who we are today.",
    },
    {
      title: "Our People",
      path: "/OurPeople",
      icon: "👥",
      description:
        "Meet the dedicated team and volunteers who power the work of Intentional Research Action Foundation (IRAF) every day.",
    },
    {
      title: "Our Strategic Values",
      path: "/OurStretegicValues",
      icon: "⭐",
      description:
        "Understand the core values and strategic principles that guide every decision we make.",
    },
    {
      title: "Certificates & License",
      path: "/CertificatesLicense",
      icon: "📜",
      description:
        "View the official certifications and licenses that validate Intentional Research Action Foundation (IRAF)'s credibility.",
    },
    {
      title: "Contact",
      path: "/Contact",
      icon: "📬",
      description:
        "Get in touch with the Intentional Research Action Foundation (IRAF) team for inquiries, partnerships, or support.",
    },
  ];

  return (
    <div className="about-us-page">
      <div className="about-hero">
        <h1>About Us</h1>
        <p>
          Intentional Research Action Foundation (IRAF) is committed to transparency, integrity, and impact.
          Explore who we are, what we stand for, and the people behind our work.
        </p>
      </div>

      <div className="about-cards-container">
        {aboutSections.map((section) => (
          <Link to={section.path} key={section.title} className="about-card">
            <div className="about-card-icon">{section.icon}</div>
            <h2 className="about-card-title">{section.title}</h2>
            <p className="about-card-description">{section.description}</p>
            <span className="about-card-link">Learn More →</span>
          </Link>
        ))}
      </div>

      <div className="about-image-gallery">
        <img src="/images/education08.png" alt="Intentional Research Action Foundation (IRAF)" />
      </div>
    </div>
  );
};

export default AboutUs;
