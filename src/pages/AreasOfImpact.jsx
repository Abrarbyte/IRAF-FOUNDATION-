import { Link } from "react-router-dom";
import React from "react";

const AreasOfImpact = () => {
  const impactAreas = [
    {
      title: "Health",
      path: "/Health",
      icon: "🏥",
      description:
        "Providing healthcare support, medical aid, and health awareness programs to communities in need.",
    },
    {
      title: "Environment",
      path: "/Environment",
      icon: "🌿",
      description:
        "Promoting environmental sustainability, clean energy, and conservation efforts worldwide.",
    },
    {
      title: "Development",
      path: "/Development",
      icon: "🏗️",
      description:
        "Supporting infrastructure development, economic growth, and community empowerment initiatives.",
    },
    {
      title: "Education",
      path: "/Education",
      icon: "📚",
      description:
        "Expanding access to quality education, scholarships, and learning resources for all.",
    },
  ];

  return (
    <div className="areas-of-impact-page">
      <div className="impact-hero">
        <h1>Areas of Impact</h1>
        <p>
          IRAF Foundation works across four key areas to create lasting positive
          change in communities around the world.
        </p>
      </div>

      <div className="impact-cards-container">
        {impactAreas.map((area) => (
          <Link to={area.path} key={area.title} className="impact-card">
            <div className="impact-card-icon">{area.icon}</div>
            <h2 className="impact-card-title">{area.title}</h2>
            <p className="impact-card-description">{area.description}</p>
            <span className="impact-card-link">Learn More →</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AreasOfImpact;
