import React from "react";

const Development = () => {
  const developmentBlocks = [
    {
      icon: "🏗️",
      title: "Infrastructure Building",
      description:
        "Constructing schools, hospitals, roads, and community centers to provide essential infrastructure in underserved regions.",
    },
    {
      icon: "💼",
      title: "Economic Empowerment",
      description:
        "Supporting micro-enterprises, vocational training, and livelihood programs to reduce poverty and create sustainable income.",
    },
    {
      icon: "🤝",
      title: "Community Capacity Building",
      description:
        "Strengthening local organizations and community leaders to drive self-sustaining development from within.",
    },
    {
      icon: "🏘️",
      title: "Housing & Shelter",
      description:
        "Providing safe, affordable housing solutions for displaced families and communities living in inadequate conditions.",
    },
    {
      icon: "📡",
      title: "Digital Inclusion",
      description:
        "Bridging the digital divide by providing technology access, internet connectivity, and digital literacy training.",
    },
    {
      icon: "⚖️",
      title: "Good Governance & Policy",
      description:
        "Advocating for transparent governance, human rights, and evidence-based policies that promote equitable development.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero development-hero">
        <div className="sub-page-hero-icon">🏗️</div>
        <h1>Development</h1>
        <p>
          IRAF Foundation drives sustainable development by empowering
          communities, building infrastructure, and creating pathways out of
          poverty for people around the world.
        </p>
      </div>

      <div className="sub-page-blocks">
        {developmentBlocks.map((block) => (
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

export default Development;
