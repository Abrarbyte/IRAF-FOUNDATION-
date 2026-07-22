import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import "./Skills.css";

const skills = [
  { name: "PHP (Core PHP)", level: "★★★★★" },
  { name: "JavaScript", level: "★★★★★" },
  { name: "AJAX & jQuery", level: "★★★★★" },
  { name: "SQL/MySQL", level: "★★★★★" },
  { name: "HTML/CSS/Bootstrap", level: "★★★★☆" },
  { name: "Responsive Design", level: "★★★★☆" },
  { name: "REST APIs", level: "★★★★☆" },
  { name: "Payment Gateway Integration", level: "★★★★★" },
  { name: "Debugging Legacy Code", level: "★★★★★" },
  { name: "Full Stack Development", level: "★★★★★" }
];

const Skills = () => {
  const [qrDataUrl, setQrDataUrl] = useState("");
  const paypalUrl = "https://paypal.me/your-paypal-id";

  useEffect(() => {
    QRCode.toDataURL(paypalUrl, {
      margin: 2,
      width: 260,
      color: {
        dark: "#111827",
        light: "#f8fafc"
      }
    })
      .then(setQrDataUrl)
      .catch((error) => {
        console.error("PayPal QR generation failed:", error);
      });
  }, [paypalUrl]);

  return (
    <div className="skills-page">
      <div className="skills-card">
        <h1>Skill Set</h1>
        <p className="skills-intro">This website is now replaced with the requested skills summary.</p>
        <table className="skills-table">
          <thead>
            <tr>
              <th>Skill</th>
              <th>Level Expected</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill.name}>
                <td>{skill.name}</td>
                <td>{skill.level}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="paypal-qr-card">
          <h2>PayPal Donation QR</h2>
          <p>Scan this QR code to open PayPal and donate directly.</p>
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="PayPal QR Code" className="paypal-qr-image" />
          ) : (
            <div className="qr-loading">Generating PayPal QR code…</div>
          )}
          <p className="paypal-link">
            Or open: <a href={paypalUrl} target="_blank" rel="noreferrer">{paypalUrl}</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
