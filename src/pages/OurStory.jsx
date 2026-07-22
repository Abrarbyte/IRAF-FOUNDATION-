import React from "react";

const OurStory = () => {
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
      <div className="sub-page-hero story-hero">
        <div className="sub-page-hero-icon">📖</div>
        <h1>Our Story</h1>
        <p>
          The story of IRAF Foundation is one of intention, courage, and
          relentless commitment to making the world a better place — one
          community at a time.
        </p>
      </div>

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
  );
};

export default OurStory;
