import React, { useEffect, useRef, useState } from "react";
import "./Skills.css";

const skillGroups = [
  {
    id: "js",
    icon: "⚡",
    color: "#f7df1e",
    glow: "rgba(247,223,30,0.25)",
    title: "JavaScript",
    badge: "Advanced",
    badgeColor: "#f7df1e",
    badgeText: "#000",
    highlight: true,
    description:
      "Advanced implementation knowledge with hands-on experience across multiple live projects. Proficient in ES6+, async/await, Promises, closures, event delegation, DOM manipulation, and module systems.",
    tags: ["ES6+", "Async/Await", "Closures", "DOM", "Modules", "Event Handling"],
    projects: [
      "IRAF Foundation Full-Stack Web App (React + Node.js)",
      "Dynamic Donation Portal with Live Payment Gateway Integration",
      "Real-time Receipt Generator with jsPDF",
    ],
    proficiency: 95,
  },
  {
    id: "webdesign",
    icon: "🎨",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.25)",
    title: "Web Page Design",
    badge: "Expert",
    badgeColor: "#38bdf8",
    badgeText: "#000",
    highlight: true,
    description:
      "Hands-on expertise in Responsive & Adaptive design, ensuring pixel-perfect layouts across all devices. Applied performance optimizations including lazy loading, image compression, CSS minification, and critical render path techniques for fast loading.",
    tags: ["Responsive", "Adaptive", "Fast Loading", "Mobile-First", "CSS Grid", "Flexbox", "Bootstrap"],
    projects: [
      "Fully responsive NGO website with 20+ pages",
      "Mobile-first adaptive layouts with hamburger navigation",
      "Performance-optimized pages with lazy image loading",
    ],
    proficiency: 90,
  },
  {
    id: "php",
    icon: "🐘",
    color: "#8993be",
    glow: "rgba(137,147,190,0.25)",
    title: "Advanced PHP",
    badge: "Advanced",
    badgeColor: "#8993be",
    badgeText: "#fff",
    highlight: true,
    description:
      "Advanced PHP handling including OOP, MVC architecture, session management, form validation, file uploads, REST API development, and database interaction using PDO and MySQLi.",
    tags: ["Core PHP", "OOP", "MVC", "PDO", "Sessions", "REST APIs", "File Uploads"],
    projects: [
      "Custom CMS built with Core PHP MVC architecture",
      "Secure login & registration system with bcrypt hashing",
      "RESTful API endpoints for mobile app consumption",
    ],
    proficiency: 92,
  },
  {
    id: "ajax",
    icon: "🔄",
    color: "#f97316",
    glow: "rgba(249,115,22,0.25)",
    title: "AJAX & jQuery",
    badge: "Advanced",
    badgeColor: "#f97316",
    badgeText: "#fff",
    highlight: true,
    description:
      "Advanced AJAX implementation for seamless async data fetching without page reload. Expert-level jQuery for DOM traversal, event handling, animations, and plugin integration. Built dynamic UIs with live search, real-time form validation, and instant data updates.",
    tags: ["AJAX", "jQuery", "Fetch API", "XHR", "JSON", "Live Search", "Async UI"],
    projects: [
      "Live donation form with async payment submission",
      "Real-time admin dashboard data refresh with AJAX polling",
      "Dynamic content loader without page reload",
    ],
    proficiency: 93,
  },
  {
    id: "rapid",
    icon: "🚀",
    color: "#22c55e",
    glow: "rgba(34,197,94,0.25)",
    title: "Rapid Development",
    badge: "Key Strength",
    badgeColor: "#22c55e",
    badgeText: "#fff",
    highlight: true,
    description:
      "Ability to swiftly code complex requirements and independently push project progress at a rapid pace. Comfortable working under deadlines, breaking down large features into deliverable chunks, and writing clean, maintainable code quickly.",
    tags: ["Problem Solving", "Fast Delivery", "Independent", "Clean Code", "Deadline-Driven"],
    projects: [
      "Built complete IRAF Foundation website independently from scratch",
      "Delivered multi-payment gateway integration (Razorpay + PayPal + QR) in single sprint",
      "Rapid prototyping and feature iteration based on live feedback",
    ],
    proficiency: 90,
  },
  {
    id: "phpframeworks",
    icon: "🏗️",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.25)",
    title: "Core PHP & Frameworks",
    badge: "Advanced",
    badgeColor: "#a855f7",
    badgeText: "#fff",
    highlight: true,
    description:
      "Ability to swiftly code complex requirements using Core PHP as well as popular PHP frameworks and models. Proficient in building scalable, modular back-end systems that are easy to maintain and extend.",
    tags: ["Core PHP", "Laravel Concepts", "MVC Pattern", "Composer", "Eloquent", "Blade Templates", "Middleware"],
    projects: [
      "Core PHP MVC framework built from scratch for NGO platform",
      "Database abstraction layer using PDO with prepared statements",
      "Modular service-layer architecture for payment processing",
    ],
    proficiency: 88,
  },
];

const SkillCard = ({ skill, index }) => {
  const [animated, setAnimated] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), index * 120);
        }
      },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`skill-card ${animated ? "visible" : ""} ${skill.highlight ? "highlighted" : ""}`}
      style={{ "--glow": skill.glow, "--accent": skill.color }}
    >
      <div className="skill-card-top">
        <div className="skill-icon-wrap" style={{ background: skill.glow }}>
          <span className="skill-icon">{skill.icon}</span>
        </div>
        <div className="skill-header-text">
          <h2 className="skill-title">{skill.title}</h2>
          <span
            className="skill-badge"
            style={{ background: skill.badgeColor, color: skill.badgeText }}
          >
            {skill.badge}
          </span>
        </div>
      </div>

      <div className="skill-proficiency">
        <div className="proficiency-label">
          <span>Proficiency</span>
          <span className="proficiency-percent" style={{ color: skill.color }}>
            {animated ? `${skill.proficiency}%` : "0%"}
          </span>
        </div>
        <div className="proficiency-bar-bg">
          <div
            className="proficiency-bar-fill"
            style={{
              width: animated ? `${skill.proficiency}%` : "0%",
              background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
              boxShadow: animated ? `0 0 12px ${skill.glow}` : "none",
            }}
          />
        </div>
      </div>

      <p className="skill-desc">{skill.description}</p>

      <div className="skill-tags">
        {skill.tags.map((tag) => (
          <span key={tag} className="skill-tag" style={{ borderColor: skill.color + "55", color: skill.color }}>
            {tag}
          </span>
        ))}
      </div>

      <div className="skill-projects">
        <h4 className="projects-heading">📁 Project Experience</h4>
        <ul>
          {skill.projects.map((p) => (
            <li key={p}>
              <span className="project-dot" style={{ background: skill.color }} />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <div className="skills-page">
      {/* Hero Header */}
      <div className="skills-hero">
        <div className="skills-hero-badge">💼 Interview Skills Portfolio</div>
        <h1 className="skills-hero-title">
          Technical <span className="highlight-text">Skill Set</span>
        </h1>
        <p className="skills-hero-sub">
          Advanced, production-proven expertise across full-stack web development.<br />
          Every skill backed by real project experience.
        </p>
        <div className="skills-stats">
          <div className="stat-pill">⚡ 6 Core Skills</div>
          <div className="stat-pill">📦 15+ Technologies</div>
          <div className="stat-pill">🚀 Production Projects</div>
        </div>
      </div>

      {/* Skill Cards Grid */}
      <div className="skills-grid">
        {skillGroups.map((skill, i) => (
          <SkillCard key={skill.id} skill={skill} index={i} />
        ))}
      </div>

      {/* Summary Banner */}
      <div className="skills-summary-banner">
        <div className="summary-inner">
          <h3>🎯 What I Bring to the Table</h3>
          <p>
            I independently designed and delivered a complete full-stack web application for the
            IRAF Foundation — covering frontend design, backend APIs, MySQL database management,
            multi-gateway payment integration (Razorpay, PayPal, QR), and production deployment.
            I write fast, clean, maintainable code and thrive under deadlines.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
