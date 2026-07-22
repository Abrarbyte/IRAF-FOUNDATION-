import React from "react";
import "./EconomicDevelopment.css";

const EconomicDevelopment = () => {
  return (
    <div className="economic-page">

      {/* ================= HERO SECTION ================= */}
      <section className="economic-hero">
        <h1>Sustainable Development</h1>
        <p>
          Our various livelihoods initiatives aim to ensure that every
          household earns a minimum annual income of ₹2 lakhs by providing
          access to diversified and resilient livelihood opportunities.
        </p>
      </section>


      {/* ================= INTRO SECTION ================= */}
      <section className="economic-intro container">
        <div className="intro-grid">

          <div className="intro-image">
            <img
              src="/images/economy06.png"
              alt="Livelihood farming initiative"
            />
          </div>

          <div className="intro-content">
            <h2>Building Sustainable Livelihoods, On and Off the Farm</h2>
            <p>
              Our livelihood initiatives enhance rural prosperity through a
              comprehensive approach. The On-Farm Programme promotes sustainable,
              year-round farming of vegetables, fruits, and flowers with
              techniques like drip irrigation, farm ponds, and rainwater harvesting.
              The Off-Farm Programme offers steady income through activities such
              as dairy farming, goatery, poultry, and fishing.
            </p>
            <p>
              The Non-Farm Programme focuses on empowering women and youth
              with vocational skills such as masonry, electrical work,
              data entry, hospitality, and beauty services — enabling
              sustainable employment and entrepreneurship.
            </p>
          </div>

        </div>
      </section>


      {/* ================= IMPACT SECTION ================= */}
      <section className="impact-section">
        <div className="container">
          <h2>Our Impact</h2>
          <p className="impact-subtext">
            Over 2,50,000 individuals have benefitted from IRAF
            livelihood programmes, augmenting rural incomes significantly.
          </p>

          <div className="impact-grid">

            <div className="impact-card">
              <h3>Rs. 1260 million</h3>
              <p>added to annual GDP through community livelihood initiatives</p>
            </div>

            <div className="impact-card">
              <h3>50,800+</h3>
              <p>entrepreneurs empowered across livestock and farm initiatives</p>
            </div>

            <div className="impact-card">
              <h3>10,500+</h3>
              <p>youth skilled through training programs</p>
            </div>

            <div className="impact-card">
              <h3>103,000+</h3>
              <p>farmers trained through capacity-building programs</p>
            </div>

            <div className="impact-card">
              <h3>21,352</h3>
              <p>women empowered across livelihood programs</p>
            </div>

          </div>
        </div>
      </section>


      {/* ================= PROGRAMMES SECTION ================= */}
      <section className="programmes-section">
        <div className="container">
          <h2>Economic Development Programmes</h2>

          <div className="programme-grid">

            <div className="programme-card">
              <img src="/images/economy04.png" alt="On Farm Programme" />
              <h4>On Farm</h4>
              <p>
                Empowers farmers with sustainable, year-round cultivation
                techniques including vegetables, fruits, flowers,
                drip irrigation, and rainwater harvesting.
              </p>
            </div>

            <div className="programme-card">
              <img src="/images/economy02.png" alt="Off Farm Programme" />
              <h4>Off Farm</h4>
              <p>
                Creates steady income through dairy farming, goat rearing,
                poultry, fishing, hydroponic fodder, and market linkages.
              </p>
            </div>

            <div className="programme-card">
              <img src="/images/economy01.png" alt="Non Farm Programme" />
              <h4>Non Farm</h4>
              <p>
                Provides vocational skills training in trades like masonry,
                electrical work, hospitality, beauty services and more.
              </p>
            </div>

            <div className="programme-card">
              <img src="/images/economy03.png" alt="Swadhin Livelihood Initiative" />
              <h4>Swadhin</h4>
              <p>
                A livelihood initiative empowering rural women entrepreneurs
                and farmers by promoting sustainable, premium products.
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
              src="/images/economy05.png"
              alt="Farmer success story"
            />
          </div>

          <div className="stories-content">
            <h3>Sweet homecoming</h3>
            <p>
              Once determined to move to the city, Amar found new hope
              through sustainable farming initiatives supported by IRAF.
              With drip irrigation and improved techniques, his farm flourished.
            </p>
            <p>
              Today, Amar grows mango, turmeric, avocado, pineapple and
              dragon fruit — becoming an inspiration for farmers across
              the region.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default EconomicDevelopment;
