import React from "react";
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
      </div>
    </div>
  );
};

export default Skills;
