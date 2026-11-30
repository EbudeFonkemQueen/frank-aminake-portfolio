
import "./About.css";

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="about-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <p>
            I am a Civil and Environmental Engineer with an
            interest in developing sustainable solutions to
            environmental and infrastructure challenges.
          </p>

          <p>
            My academic and professional experiences have
            exposed me to different areas of engineering,
            including waste management, water supply systems,
            structural design and environmental assessment.
          </p>

          <p>
            I enjoy applying engineering knowledge, analytical
            skills and practical approaches to projects that
            contribute to more sustainable communities and
            efficient use of resources.
          </p>
        </div>

        <div className="about-highlight">
          <span className="about-highlight-number">01</span>
          <h3>Engineering with purpose</h3>
          <p>
            Combining technical knowledge with a commitment
            to sustainability and practical impact.
          </p>
        </div>
      </div>
    </section>
  );
}
