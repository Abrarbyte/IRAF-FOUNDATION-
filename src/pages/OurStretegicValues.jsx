import React from "react";

const OurStretegicValues = () => {
  const valuesBlocks = [
    {
      icon: "🎯",
      title: "Intentionality",
      description:
        "Every action we take is deliberate and purposeful — grounded in evidence, guided by data, and designed to create lasting positive change.",
    },
    {
      icon: "🔍",
      title: "Rigor & Excellence",
      description:
        "We hold ourselves to the highest standards of research, program design, and implementation — because the communities we serve deserve nothing less.",
    },
    {
      icon: "🤝",
      title: "Collaboration",
      description:
        "We believe that the most powerful solutions emerge when diverse minds, organizations, and communities work together toward shared goals.",
    },
    {
      icon: "💡",
      title: "Innovation",
      description:
        "We embrace creative thinking and new approaches — constantly seeking better, smarter, and more effective ways to address complex challenges.",
    },
    {
      icon: "⚖️",
      title: "Integrity & Transparency",
      description:
        "We operate with complete honesty and accountability — being transparent with our partners, donors, and the communities we serve.",
    },
    {
      icon: "🌱",
      title: "Sustainability",
      description:
        "We design programs for long-term impact — building local capacity and ownership so communities can sustain progress independently.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero values-hero">
        <div className="sub-page-hero-icon">⭐</div>
        <h1>Our Strategic Values</h1>
        <p>
          Our strategic values are the compass that guides every decision,
          program, and partnership at IRAF Foundation — ensuring we remain true
          to our mission and accountable to those we serve.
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

export default OurStretegicValues;
