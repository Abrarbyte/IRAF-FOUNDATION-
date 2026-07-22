import React from "react";

const Environment = () => {
  const environmentBlocks = [
    {
      icon: "🌱",
      title: "Reforestation & Green Spaces",
      description:
        "Planting trees and restoring green spaces to combat deforestation, improve air quality, and support biodiversity.",
    },
    {
      icon: "♻️",
      title: "Waste Management",
      description:
        "Promoting recycling, waste reduction, and responsible disposal practices in communities to reduce environmental pollution.",
    },
    {
      icon: "☀️",
      title: "Clean & Renewable Energy",
      description:
        "Supporting the transition to solar, wind, and other renewable energy sources to reduce carbon emissions.",
    },
    {
      icon: "💧",
      title: "Clean Water Access",
      description:
        "Building water purification systems and sanitation infrastructure to provide safe drinking water to underserved communities.",
    },
    {
      icon: "🌊",
      title: "Ocean & River Conservation",
      description:
        "Protecting aquatic ecosystems through clean-up drives, pollution monitoring, and sustainable fishing advocacy.",
    },
    {
      icon: "🌡️",
      title: "Climate Change Awareness",
      description:
        "Educating communities and policymakers about the impacts of climate change and promoting sustainable lifestyle choices.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero environment-hero">
        <div className="sub-page-hero-icon">🌿</div>
        <h1>Environment</h1>
        <p>
          IRAF Foundation champions environmental sustainability — protecting
          natural resources, promoting clean energy, and building resilient
          communities for future generations.
        </p>
      </div>

      <div className="sub-page-blocks">
        {environmentBlocks.map((block) => (
          <div className="sub-page-block" key={block.title}>
            <div className="sub-page-block-icon">{block.icon}</div>
            <h2 className="sub-page-block-title">{block.title}</h2>
            <p className="sub-page-block-description">{block.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Environment;
