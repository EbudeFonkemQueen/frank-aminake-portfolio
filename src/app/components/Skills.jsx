
import "./Skills.css";

const skillCategories = [
  {
    title: "Engineering & Design",
    skills: ["AutoCAD", "Revit", "WaterCAD", "EnergyPlus"],
  },
  {
    title: "Environmental Analysis",
    skills: ["GIS", "OpenLCA"],
  },
  {
    title: "Programming & Data Analysis",
    skills: ["Python", "R", "Power BI"],
  },
  {
    title: "Project & Productivity Tools",
    skills: ["MS Project", "MS Office"],
  },
];

export default function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="skills-heading">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>Skills & Expertise</h2>
        <p>
          Technical tools and software that support my
          engineering, environmental analysis and project work.
        </p>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div className="skill-card" key={category.title}>
            <span className="skill-number">
              0{index + 1}
            </span>

            <h3>{category.title}</h3>

            <div className="skill-list">
              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
