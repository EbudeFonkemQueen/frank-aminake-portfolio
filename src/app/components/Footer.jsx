
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            Frank Aminake
          </a>
          <p>Civil and Environmental Engineer</p>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://www.linkedin.com/in/frank-fonkem-aminake-1714251b0"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-linkedin"
        >
          LinkedIn ↗
        </a>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Frank Fonkem Aminake.
          All rights reserved.
        </p>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
