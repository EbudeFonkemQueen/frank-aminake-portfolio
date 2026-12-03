
import Image from "next/image";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>

        <h1>Frank Fonkem Aminake</h1>

        <h2>Civil and Environmental Engineer</h2>

        <p className="hero-tagline">
          With passion for sustainable systems and
          resource-efficient infrastructure.
        </p>

        <p className="hero-description">
          An internationally minded engineer with experience
          in waste management, energy systems, water network
          design, life cycle assessment and sustainable
          construction.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-primary-btn">
            View My Projects
          </a>

          <a
            href="/documents/frank-aminake-cv.pdf"
            className="hero-secondary-btn"
            download
          >
            Download CV
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        <Image
          src="/Images/frank-aminake-site-photo.jpeg"
          alt="Frank Fonkem Aminake at an engineering worksite"
          width={1024}
          height={1536}
          priority
          className="hero-image"
        />
      </div>
    </section>
  );
}
