import React from "react";

const OurVisionAndStory = () => {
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

  const storyBlocks = [
    {
      icon: "🌱",
      title: "The Beginning",
      description:
        "IRAF Foundation was born from a simple but powerful belief: that intentional research, combined with compassionate action, can transform lives and communities.",
    },
    {
      icon: "🔬",
      title: "Research-Driven Roots",
      description:
        "From the start, we committed to evidence-based approaches — using rigorous data and world-class research to guide every program and initiative we undertake.",
    },
    {
      icon: "🤝",
      title: "Building Partnerships",
      description:
        "We grew by forging deep partnerships with researchers, governments, community leaders, and organizations who share our commitment to purposeful change.",
    },
    {
      icon: "🌍",
      title: "Expanding Our Reach",
      description:
        "From local communities to global stages, IRAF Foundation expanded its impact across health, education, environment, and development sectors worldwide.",
    },
    {
      icon: "🏆",
      title: "Milestones & Impact",
      description:
        "Over the years, we have reached hundreds of thousands of lives — building schools, delivering healthcare, restoring ecosystems, and empowering communities.",
    },
    {
      icon: "🚀",
      title: "Looking Forward",
      description:
        "Our story is still being written. With every project, every partnership, and every life changed, IRAF Foundation continues to grow in purpose and impact.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero vision-hero">
        <div className="sub-page-hero-bg">
          <img src="/images/home02.jpeg" alt="Vision and Story" />
        </div>
        <div className="sub-page-hero-overlay" />
        <div className="sub-page-hero-content">
          <div className="sub-page-hero-icon">🔭</div>
          <h1>Our Vision & Story</h1>
          <p>
            IRAF Foundation envisions a just, equitable, and sustainable world —
            where every person has the opportunity to thrive and every community
            has the power to shape its own future. Our story is one of intention, 
            courage, and relentless commitment to making the world a better place — 
            one community at a time.
          </p>
        </div>
      </div>

      <div className="sub-page-section">
        <h2 className="sub-page-section-title">Our Vision</h2>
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

      <div className="sub-page-section">
        <h2 className="sub-page-section-title">Our Story</h2>
        <div className="sub-page-blocks">
          {storyBlocks.map((block) => (
            <div className="sub-page-block" key={block.title}>
              <div className="sub-page-block-icon">{block.icon}</div>
              <h2 className="sub-page-block-title">{block.title}</h2>
              <p className="sub-page-block-description">{block.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurVisionAndStory;
