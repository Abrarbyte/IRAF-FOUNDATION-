import React from "react";

const Healthcare = () => {
  const valuesBlocks = [
    {
      icon: "�",
      title: "Healthcare",
      description:
        "We design programs for long-term impact — building local capacity and ownership so communities can sustain progress independently.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero values-hero">
        <div className="sub-page-hero-icon">🌱</div>
        <h1>Our Sustainable Development</h1>
        <p>
          Our sustainable development initiatives focus on creating long-lasting, self-sufficient communities through education, infrastructure, and economic empowerment.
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

export default Healthcare;
