
import "./Education.css";

export default function Education() {
  return (
    <section className="education section" id="education">
      <div className="education-heading">
        <p className="section-label">ACADEMIC BACKGROUND</p>
        <h2>Education</h2>
        <p className="education-intro">
          My academic journey and the knowledge that
          continues to shape my engineering career.
        </p>
      </div>

      <div className="education-timeline">
        <div className="education-item">
          <div className="education-marker"></div>

          <div className="education-card">
            <span className="education-date">2025 – Present</span>

            <h3>
              MSc Environmental Engineering
            </h3>

            <h4>Life Cycle Engineering</h4>

            <p className="education-institution">
              University of Southern Denmark (SDU)
            </p>

            <p className="education-description">
              Focus on sustainability, environmental
              technologies and eco-efficient engineering,
              with practical experience through real-life
              project work.
            </p>

            <p className="education-grade">
              Average grade: 10
            </p>
          </div>
        </div>

        <div className="education-item">
          <div className="education-marker"></div>

          <div className="education-card">
            <span className="education-date">2019 – 2023</span>

            <h3>
              BSc Civil and Environmental Engineering
            </h3>

            <p className="education-institution">
              Catholic University Institute of Buea (CUIB)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
