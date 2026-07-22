import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [counter, setCounter] = useState({ students: 0, schools: 0, countries: 0, volunteers: 0 });
  const sectionRefs = useRef([]);
  const counterStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.dataset.section;
            setVisibleSections((prev) => ({ ...prev, [key]: true }));

            // Start counters when stats section is visible
            if (key === "stats" && !counterStarted.current) {
              counterStarted.current = true;
              animateCounters();
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const targets = { students: 153688, schools: 1437, countries: 12, volunteers: 5000 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

      setCounter({
        students: Math.floor(targets.students * eased),
        schools: Math.floor(targets.schools * eased),
        countries: Math.floor(targets.countries * eased),
        volunteers: Math.floor(targets.volunteers * eased),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounter(targets);
      }
    }, interval);
  };

  const howWeWork = [
    {
      icon: "🎓",
      step: "01",
      title: "Education",
      text: "Empowering minds through quality education and learning opportunities for all.",
      link: "/Education"
    },
    {
      icon: "🏥",
      step: "02",
      title: "Health",
      text: "Providing healthcare services and medical support to communities in need.",
      link: "/Health"
    },
    {
      icon: "🌱",
      step: "03",
      title: "Environment",
      text: "Promoting sustainable practices and protecting our natural resources.",
      link: "/Environment"
    },
    {
      icon: "📈",
      step: "04",
      title: "Development",
      text: "Building infrastructure and creating opportunities for economic growth.",
      link: "/Development"
    },
  ];

  const stats = [
    { value: counter.students.toLocaleString(), label: "Students Impacted", icon: "🎓" },
    { value: counter.schools.toLocaleString(), label: "Schools Reached", icon: "🏫" },
    { value: counter.countries + "+", label: "Countries", icon: "🌍" },
    { value: counter.volunteers.toLocaleString() + "+", label: "Volunteers", icon: "💛" },
  ];

  return (
    <div className="home-page">

      {/* ===== HEADER BANNER ===== */}
      <section className="project-header">
        <div className="project-header-bg">
          <img src="/images/home01.jpeg" alt="Intentional Research Action Foundation" />
        </div>
        <div className="project-header-overlay" />
        <div className="project-header-content">
          <div className="project-header-badge">HOME</div>
          <h1>Intentional Research<br />Action Foundation</h1>
          <p>
            Driving lasting Intentional Impact through world-class research,
            innovation, and evidence-based action.
          </p>
        </div>
        <div className="project-header-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
      </section>

      {/* ===== ABOUT STRIP ===== */}
      <section
        className={`home-about fade-in-section ${visibleSections["about"] ? "visible" : ""}`}
        data-section="about"
        ref={(el) => (sectionRefs.current[0] = el)}
      >
        <div className="home-about-inner">
          <span className="home-section-label">Who We Are</span>
          <h2>Intentional Research Action Foundation (IRAF)</h2>
          <p>
            A nonprofit organization working to uplift communities through education,
            healthcare, and sustainable development. We empower individuals to create
            positive change and build a better future for all.
          </p>
          <p>
            Our mission is to bring <strong>Inspiring Relief and Faith</strong> to
            people in need and help them build better futures.
          </p>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section
        className={`home-stats fade-in-section ${visibleSections["stats"] ? "visible" : ""}`}
        data-section="stats"
        ref={(el) => (sectionRefs.current[1] = el)}
      >
        {stats.map((stat) => (
          <div className="home-stat-card" key={stat.label}>
            <div className="home-stat-icon">{stat.icon}</div>
            <div className="home-stat-value">{stat.value}</div>
            <div className="home-stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* ===== HOW WE WORK ===== */}
      <section
        className={`home-how fade-in-section ${visibleSections["how"] ? "visible" : ""}`}
        data-section="how"
        ref={(el) => (sectionRefs.current[2] = el)}
      >
        <div className="home-how-header">
          <span className="home-section-label">Our Approach</span>
          <h2>How We Work</h2>
        </div>
        <div className="home-how-grid">
          {howWeWork.map((item, i) => (
            <Link 
              to={item.link}
              className="home-how-card"
              key={item.title}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="home-how-step">{item.step}</div>
              <div className="home-how-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== GALLERY SECTION ===== */}
      <section
        className={`home-gallery fade-in-section ${visibleSections["gallery"] ? "visible" : ""}`}
        data-section="gallery"
        ref={(el) => (sectionRefs.current[3] = el)}
      >
        <div className="home-gallery-header">
          <span className="home-section-label">Our Community</span>
          <h2>Intentional Research Action Foundation</h2>
        </div>
        <div className="home-gallery-grid">
          <div className="home-gallery-item large">
            <img src="/images/students-studying.jpg" alt="Students Studying" />
            <div className="home-gallery-caption">Our Next Generation</div>
          </div>
          <div className="home-gallery-item">
            <img src="/images/campus-life.jpg" alt="Campus Life" />
            <div className="home-gallery-caption">Campus Life</div>
          </div>
        </div>
        <p className="home-gallery-text">
          Every life deserves a certain amount of dignity, no matter how poor or
          damaged the shell that carries it. We are committed to providing that
          dignity through our work in education, healthcare, and sustainable
          development.
        </p>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section
        className={`home-cta fade-in-section ${visibleSections["cta"] ? "visible" : ""}`}
        data-section="cta"
        ref={(el) => (sectionRefs.current[4] = el)}
      >
        <div className="home-cta-inner">
          <h2>Ready to Make a Difference?</h2>
          <p>
            Join thousands of supporters who are helping Intentional Research Action Foundation (IRAF) create
            lasting change in communities around the world.
          </p>
          <div className="home-cta-btns">
            <Link to="/OurProject" className="home-btn-primary">
              Our Projects 🚀
            </Link>
            <Link to="/DONATE" className="home-btn-white">
              Donate Now ❤️
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
