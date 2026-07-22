import { Link } from "react-router-dom";
import React from "react";

const Media = () => {
  const mediaSections = [
    {
      title: "Blog",
      path: "/Blog",
      icon: "✍️",
      description:
        "Read thought-provoking articles, stories from the field, and expert insights from the IRAF Foundation team.",
    },
    {
      title: "News",
      path: "/News",
      icon: "📰",
      description:
        "Stay up to date with the latest news, updates, and announcements from IRAF Foundation and our global programs.",
    },
    {
      title: "Publications",
      path: "/Publications",
      icon: "📄",
      description:
        "Access our research reports, policy briefs, and publications that inform evidence-based action worldwide.",
    },
  ];

  return (
    <div className="about-us-page">
      <div className="about-hero" style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}>
        <h1>Media</h1>
        <p>
          Explore IRAF Foundation's stories, news, and research — connecting
          you to the work, the people, and the impact that drives our mission
          forward.
        </p>
      </div>

      <div className="about-cards-container">
        {mediaSections.map((section) => (
          <Link to={section.path} key={section.title} className="about-card">
            <div className="about-card-icon">{section.icon}</div>
            <h2 className="about-card-title">{section.title}</h2>
            <p className="about-card-description">{section.description}</p>
            <span className="about-card-link">Explore →</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Media;
