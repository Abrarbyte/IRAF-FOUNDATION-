import React from "react";
import "./Education.css";

const Education = () => {
  return (
    <div className="education-page">
      
      {/* ================= HERO SECTION ================= */}
      <section className="education-hero">
        <h1>Education</h1>
        <p>
          IRAF is committed to transforming rural classrooms by creating a joyful,
          inclusive learning environment supported by safe infrastructure,
          trained educators, and opportunities that go beyond the traditional
          curriculum to nurture conscious citizens.
        </p>

        <div className="hero-image">
          <img src="/images/education01.png" alt="Students in classroom" />
        </div>
      </section>


      {/* ================= NURTURING SECTION ================= */}
      <section className="nurturing-section container">
        <div className="nurturing-grid">
          <div className="nurturing-image">
            <img src="/images/education08.png" alt="Teacher guiding students" />
          </div>

          <div className="nurturing-content">
            <h2>Nurturing Conscious Citizens in Joyful Classrooms</h2>
            <p>
              We are transforming rural classrooms by creating a happy learning
              environment that engages not only teachers and principals but
              also parents and communities as active partners.
              Our education efforts enhance school infrastructure with essential
              amenities like clean drinking water, separate toilets for boys and girls,
              handwashing stations, and solar power to ensure uninterrupted learning.
              Through scholarships and the EduSkilling programme, we bridge the gap
              between education and opportunity.
            </p>
          </div>
        </div>
      </section>


      {/* ================= IMPACT SECTION ================= */}
      <section className="impact-section">
        <div className="container">
          <h2>Our Impact</h2>
          <p className="impact-subtext">
            Our Education programme has impacted 153,688 students in 1,437 schools,
            843 Anganwadis and 41 junior colleges through various initiatives.
          </p>

          <div className="impact-grid">
            <div className="impact-card">
              <h3>155,000+</h3>
              <p>students impacted through education efforts</p>
            </div>

            <div className="impact-card">
              <h3>9,500+</h3>
              <p>students supported through scholarship</p>
            </div>

            <div className="impact-card">
              <h3>4,500+</h3>
              <p>teachers trained across multiple programmes</p>
            </div>

            <div className="impact-card">
              <h3>659+</h3>
              <p>schools supported with library set-up</p>
            </div>

            <div className="impact-card">
              <h3>18,800+</h3>
              <p>students impacted with solar infra in schools & anganwadis</p>
            </div>
          </div>
        </div>
      </section>


      {/* ================= EDUCATION PROGRAMMES ================= */}
      <section className="programmes-section">
        <div className="container">
          <h2>Education Programmes</h2>

          <div className="programme-grid">

            <div className="programme-card">
              <img src="/images/education03.png" alt="Enabling Environment" />
              <h4>Enabling Environment</h4>
              <p>
                IRAF enhances schools with clean water, sanitation,
                and solar power, ensuring uninterrupted learning.
              </p>
            </div>

            <div className="programme-card">
              <img src="/images/education04.png" alt="Future Ready Learners" />
              <h4>Future-Ready Learners</h4>
              <p>
                Scholarships for Grades X-XII and Excellence Scholarships
                for professional degrees.
              </p>
            </div>

            <div className="programme-card">
              <img src="/images/education05.png" alt="Strengthening Soft Skills" />
              <h4>Strengthening Soft Skills</h4>
              <p>
                Through EduSkilling programme, equipping youth with skills
                such as communication and time management.
              </p>
            </div>

            <div className="programme-card">
              <img src="/images/education06.png" alt="Mindset Change" />
              <h4>Mindset Change</h4>
              <p>
                Empowering teachers and principals by involving parents
                and communities.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* ================= STORIES SECTION ================= */}
      <section className="stories-section container">
        <h2>Stories of Empowerment</h2>

        <div className="stories-grid">
          <div className="stories-image">
            <img src="/images/studedu.png" alt="Scholar Story" />
          </div>

          <div className="stories-content">
            <h3>A Scholar's Journey from Aspiration to Achievement</h3>
            <p>
              She has been a shining example of what's possible when talent meets
              opportunity and determination. Through the IRAF Excellence
              Scholarship, she was able to pursue her dream of studying
              Neuro Physiotherapy.
            </p>
            <p>
              Today, she is working towards becoming a physiotherapist,
              reflecting the power of support and self-belief.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Education;
