import React from "react";

const CertificatesLicense = () => {
  const certBlocks = [
    {
      icon: "📜",
      title: "Registration Certificate",
      description:
        "IRAF Foundation is officially registered as a non-profit organization, complying with all legal requirements and regulatory standards.",
    },
    {
      icon: "🏛️",
      title: "Government Recognition",
      description:
        "Recognized by relevant government authorities, enabling IRAF Foundation to operate legally and receive official support for its programs.",
    },
    {
      icon: "✅",
      title: "Compliance & Audits",
      description:
        "We undergo regular independent audits and compliance reviews to ensure full financial transparency and accountability to our stakeholders.",
    },
    {
      icon: "🌐",
      title: "International Accreditation",
      description:
        "IRAF Foundation holds international accreditations that validate our standards of operation and commitment to global best practices.",
    },
    {
      icon: "🤝",
      title: "Partnership Agreements",
      description:
        "Formal partnership agreements with leading organizations, governments, and institutions that endorse and support our mission.",
    },
    {
      icon: "🔒",
      title: "Data & Privacy Compliance",
      description:
        "We adhere to strict data protection and privacy regulations, ensuring the security and confidentiality of all stakeholder information.",
    },
  ];

  return (
    <div className="sub-page">
      <div className="sub-page-hero certs-hero">
        <div className="sub-page-hero-icon">📜</div>
        <h1>Certificates & License</h1>
        <p>
          IRAF Foundation operates with full legal compliance and transparency.
          Our certifications and licenses reflect our commitment to
          accountability, integrity, and trust.
        </p>
      </div>

      <div className="sub-page-blocks">
        {certBlocks.map((block) => (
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

export default CertificatesLicense;
