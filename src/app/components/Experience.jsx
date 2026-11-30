
import "./Experience.css";

const experiences = [
  {
    period: "November 2025 – Present",
    role: "Cleaning Assistant",
    company: "SMP Rengøring Service and Absolute Rengøring",
    description:
      "Provides cleaning, facility care and handyman services, contributing to well-maintained and functional environments.",
  },
  {
    period: "July 2024 – June 2025",
    role: "Structural Engineer",
    company: "ETS AMEYAHU",
    description:
      "Worked on reinforced concrete design options for beams, slabs and foundations, and reviewed structural detailing drawings.",
  },
  {
    period: "July 2023 – March 2024",
    role: "Environmental Engineer",
    company: "BUSA Sarl (CAMRAIL)",
    description:
      "Contributed to waste management practices, conducted field assessments and supported the development of environmental solutions.",
  },
];

export default function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="experience-heading">
        <p className="section-label">MY CAREER JOURNEY</p>
        <h2>Professional Experience</h2>
        <p>
          My professional experience across environmental
          engineering, structural design and facility services.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((experience, index) => (
          <article className="experience-card" key={experience.role}>
            <div className="experience-period">
              {experience.period}
            </div>

            <div className="experience-details">
              <span className="experience-number">
                0{index + 1}
              </span>

              <h3>{experience.role}</h3>

              <h4>{experience.company}</h4>

              <p>{experience.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
