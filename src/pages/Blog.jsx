import React from "react";

const Blog = () => {
  const blogBlocks = [
    {
      icon: "🌍",
      title: "Stories from the Field",
      description:
        "First-hand accounts and stories from our field workers and community partners working in some of the world's most challenging environments.",
    },
    {
      icon: "🔬",
      title: "Research Insights",
      description:
        "Deep dives into the data and research that inform IRAF Foundation's programs — translating evidence into actionable insights.",
    },
    {
      icon: "💡",
      title: "Innovation & Solutions",
      description:
        "Exploring creative approaches and innovative solutions that are transforming how we address global challenges in health, education, and development.",
    },
    {
      icon: "🤝",
      title: "Partner Spotlights",
      description:
        "Celebrating the organizations, governments, and community leaders who partner with IRAF Foundation to amplify our collective impact.",
    },
    {
      icon: "📣",
      title: "Advocacy & Policy",
      description:
        "Perspectives on policy, advocacy, and the systemic changes needed to create a more just and equitable world for all.",
    },
    {
      icon: "💛",
      title: "Volunteer Voices",
      description:
        "Personal stories and reflections from the passionate volunteers who dedicate their time and skills to IRAF Foundation's mission.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero" style={{ background: "linear-gradient(135deg, #6c3483 0%, #1a5276 100%)" }}>
        <div className="sub-page-hero-icon">✍️</div>
        <h1>Blog</h1>
        <p>
          Thought-provoking articles, field stories, and expert perspectives
          from the IRAF Foundation team — bringing our work to life through
          words.
        </p>
      </div>

      <div className="sub-page-blocks">
        {blogBlocks.map((block) => (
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

export default Blog;
