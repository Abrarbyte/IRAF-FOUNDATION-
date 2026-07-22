import React from "react";

const OurVision = () => {
  const visionBlocks = [
    {
      icon: "🌍",
      title: "A World Without Poverty",
      description:
        "We envision a world where every person has access to the resources and opportunities needed to live a dignified life free from poverty.",
    },
    {
      icon: "📚",
      title: "Universal Education",
      description:
        "A future where every child, regardless of background or geography, has access to quality education and the chance to reach their full potential.",
    },
    {
      icon: "🏥",
      title: "Health for All",
      description:
        "We strive toward a world where healthcare is a universal right — accessible, affordable, and equitable for every human being.",
    },
    {
      icon: "🌿",
      title: "Sustainable Planet",
      description:
        "A thriving planet where communities live in harmony with nature, powered by clean energy and guided by environmental stewardship.",
    },
    {
      icon: "⚖️",
      title: "Justice & Equality",
      description:
        "We envision societies built on fairness, human rights, and equal opportunity — where no one is left behind.",
    },
    {
      icon: "🤝",
      title: "Global Collaboration",
      description:
        "A connected world where governments, organizations, and communities work together with shared purpose to solve humanity's greatest challenges.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero vision-hero">
        <div className="sub-page-hero-icon">🔭</div>
        <h1>Our Vision</h1>
        <p>
          IRAF Foundation envisions a just, equitable, and sustainable world —
          where every person has the opportunity to thrive and every community
          has the power to shape its own future.
        </p>
      </div>

      <div className="sub-page-blocks">
        {visionBlocks.map((block) => (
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

export default OurVision;
