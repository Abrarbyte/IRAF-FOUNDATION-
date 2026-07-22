import React from "react";
import "./Health.css";

const Health = () => {
  return (
    <div className="health-page">

      {/* ================= HERO SECTION ================= */}
      <section className="health-hero">
        <h1>Health</h1>
        <p>
          We make primary healthcare accessible and affordable through trained
          community health volunteers who connect villages, government schemes,
          and private partner hospitals, while also promoting health-seeking
          behaviour in rural communities.
        </p>

        <div className="hero-image">
          <img
            src="/images/health01.png"
            alt="Eye check-up health service"
          />
        </div>
      </section>


      {/* ================= INTRO SECTION ================= */}
      <section className="health-intro container">
        <div className="intro-grid">

          <div className="intro-image">
            <img
              src="/images/health02.png"
              alt="Mobile health van"
            />
          </div>

          <div className="intro-content">
            <h2>Bringing quality healthcare to rural doorsteps</h2>
            <p>
              We have built a strong community-led healthcare model by creating
              a dedicated cadre of trained community health volunteers called
              IRAF, who focus on primary health care and first aid.
              Additionally, they facilitate specialized care in vision,
              maternal and child health, and pediatric care, while fostering
              community trust and collaborating seamlessly with government and
              private health stakeholders.
            </p>
          </div>

        </div>
      </section>


      {/* ================= IMPACT SECTION ================= */}
      <section className="impact-section">
        <div className="container">
          <h2>Our Impact</h2>
          <p className="impact-subtext">
            Over 4.5 lakh lives have benefited from IRAF health
            programmes, improving access to timely care and promoting
            health-seeking behaviour in rural communities.
          </p>

          <div className="impact-grid">

            <div className="impact-card">
              <h3>415,000+</h3>
              <p>people screened for vision care</p>
            </div>

            <div className="impact-card">
              <h3>2,700+</h3>
              <p>health volunteers trained within communities</p>
            </div>

            <div className="impact-card">
              <h3>130,000+</h3>
              <p>spectacles delivered to rural doorsteps</p>
            </div>

            <div className="impact-card">
              <h3>22,000+</h3>
              <p>cataract surgeries conducted to restore sight</p>
            </div>

            <div className="impact-card">
              <h3>170+</h3>
              <p>village health camps screening 19,000+ individuals</p>
            </div>

          </div>
        </div>
      </section>


      {/* ================= PROGRAMMES SECTION ================= */}
      <section className="programmes-section">
        <div className="container">
          <h2>Health Programmes</h2>

          <div className="programme-grid">

            <div className="programme-card">
              <img
                src="/images/health06.jpg"
                alt="Swades Mitras Health Volunteers"
              />
              <h4>IRAF (Health Volunteers)</h4>
              <p>
                Trained community health volunteers who provide preventive
                care, health education, treatment support and connect
                communities to hospitals.
              </p>
            </div>

            <div className="programme-card">
              <img
                src="/images/health04.jpg"
                alt="Vision care"
              />
              <h4>Vision Care</h4>
              <p>
                Mobile Vision Care programme offering screenings for
                cataracts, refractive errors, and other vision problems.
              </p>
            </div>

            <div className="programme-card">
              <img
                src="/images/health05.jpg"
                alt="Village health camp"
              />
              <h4>Village Health Camps</h4>
              <p>
                Doorstep screenings for diabetes, hypertension, cataracts,
                and reproductive health issues, followed by referrals.
              </p>
            </div>

            <div className="programme-card">
              <img
                src="/images/health03.jpg"
                alt="Children's health programme"
              />
              <h4>Children's Health</h4>
              <p>
                Delivering free, high-quality healthcare to children with
                low vision and hearing disabilities.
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
            <img
              src="/images/health07.jpg"
              alt="Health champion"
            />
          </div>

          <div className="stories-content">
            <h3>A health champion making lasting impact</h3>
            <p>
              She has not only displayed extreme compassion for the community but has
              gone beyond the call of duty on several occasions.
            </p>
            <p>
              Her strong engagement and commitment continue to empower
              communities towards better health and hygiene.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Health;
