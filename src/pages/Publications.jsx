import React from "react";

const Publications = () => {
  const publicationBlocks = [
    {
      icon: "📊",
      title: "Research Reports",
      description:
        "Comprehensive research reports presenting findings from our field studies, program evaluations, and impact assessments.",
    },
    {
      icon: "📋",
      title: "Policy Briefs",
      description:
        "Concise policy briefs designed to inform decision-makers and advocate for evidence-based policies that support vulnerable communities.",
    },
    {
      icon: "📚",
      title: "Annual Reports",
      description:
        "Our annual reports provide a transparent overview of IRAF Foundation's activities, financials, and impact over the year.",
    },
    {
      icon: "🔍",
      title: "Case Studies",
      description:
        "In-depth case studies documenting the real-world outcomes of our programs and the lessons learned along the way.",
    },
    {
      icon: "🌐",
      title: "Working Papers",
      description:
        "Preliminary research and working papers that contribute to global conversations on development, health, and sustainability.",
    },
    {
      icon: "📰",
      title: "Newsletters",
      description:
        "Regular newsletters keeping our supporters, partners, and communities informed about our latest work and upcoming initiatives.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero" style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2980b9 100%)" }}>
        <div className="sub-page-hero-icon">📄</div>
        <h1>Publications</h1>
        <p>
          IRAF Foundation's publications share our research, insights, and
          findings with the world — contributing to the global knowledge base
          for sustainable development and humanitarian action.
        </p>
      </div>

      <div className="sub-page-blocks">
        {publicationBlocks.map((block) => (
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

export default Publications;
