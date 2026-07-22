import React from "react";

const EmergencyRelief = () => {
  const valuesBlocks = [
    {
      icon: "🚨",
      title: "Emergency Relief",
      description:
        "We provide rapid response to crises with food, shelter, and essential supplies.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero values-hero">
        <div className="sub-page-hero-icon">🚨</div>
        <h1>Our Emergency Relief</h1>
        <p>
          Our emergency relief initiatives focus on providing immediate assistance to communities affected by natural disasters, conflicts, and other crises.
        </p>
      </div>

      <div className="sub-page-blocks">
        {valuesBlocks.map((block) => (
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

export default EmergencyRelief;
