
import Image from "next/image";
import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "Life Cycle Assessment",
    title: "Life Cycle Assessment of Changes in Danish Pig Production",
    description:
      "Conducted a life cycle assessment to examine the environmental implications of changes in Danish pig production.",
    tools: ["OpenLCA"],
    image: null,
  },
  {
    number: "02",
    category: "Environmental Data Analysis",
    title: "Air Quality Analysis in Various Regions in Denmark",
    description:
      "Analysed air pollution data across different Danish regions using Python and data visualisation tools.",
    tools: ["Python", "Pandas", "GeoPandas", "Matplotlib"],
    image: null,
  },
  {
    number: "03",
    category: "Waste Management",
    title: "Food Waste Management Assessment for Odense Renovation",
    description:
      "Assessed food waste through waste characterisation, sorting and treatment pathways, including cost calculations to support planning.",
    tools: ["Waste Analysis", "Cost Calculations"],
    image: null,
  },
  {
    number: "04",
    category: "Sustainability Assessment",
    title: "Sustainability Practices and Review of Dangote Cement PLC",
    description:
      "Reviewed environmental performance, corporate social responsibility, SDG alignment and sustainability reporting practices.",
    tools: ["Sustainability", "ESG", "SDGs"],
    image: null,
  },
  {
    number: "05",
    category: "Water Engineering",
    title: "Design and Simulation of a Water Supply Network",
    description:
      "Carried out field surveys and data collection, estimated water demand and designed and simulated a water supply network.",
    tools: ["WaterCAD"],
    image: null,
  },
];

export default function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="projects-heading">
        <p className="section-label">SELECTED WORK</p>
        <h2>Projects</h2>
        <p>
          A selection of academic and engineering projects
          demonstrating my technical knowledge and practical
          experience.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="project-image-content"
                />
              ) : (
                <div className="project-image-placeholder">
                  <span>PROJECT IMAGE</span>
                </div>
              )}
            </div>

            <div className="project-card-top">
              <span className="project-number">
                {project.number}
              </span>
              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tools">
              {project.tools.map((tool) => (
                <span className="project-tool" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
