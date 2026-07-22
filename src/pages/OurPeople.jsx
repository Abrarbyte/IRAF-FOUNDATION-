import React from "react";

const OurPeople = () => {
  const peopleBlocks = [
    {
      icon: "👨‍💼",
      title: "Leadership Team",
      description:
        "Our experienced leadership team brings decades of expertise in humanitarian work, research, policy, and organizational management.",
    },
    {
      icon: "🔬",
      title: "Researchers & Analysts",
      description:
        "A dedicated team of researchers and data analysts who ensure every program is grounded in evidence and designed for maximum impact.",
    },
    {
      icon: "🌍",
      title: "Field Workers",
      description:
        "Courageous field workers on the ground in communities around the world, delivering programs and building relationships that last.",
    },
    {
      icon: "🤝",
      title: "Partners & Collaborators",
      description:
        "A global network of partner organizations, governments, and institutions who amplify our reach and deepen our impact.",
    },
    {
      icon: "💛",
      title: "Volunteers",
      description:
        "Thousands of passionate volunteers who give their time, skills, and energy to support IRAF Foundation's mission every day.",
    },
    {
      icon: "🎓",
      title: "Advisors & Experts",
      description:
        "A distinguished advisory board of global experts in health, education, environment, and development who guide our strategic direction.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero people-hero">
        <div className="sub-page-hero-icon">👥</div>
        <h1>Our People</h1>
        <p>
          Behind every program, every project, and every life changed is a
          dedicated team of people who believe in the power of intentional
          action to transform the world.
        </p>
      </div>

      <div className="sub-page-blocks">
        {peopleBlocks.map((block) => (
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

export default OurPeople;
