
import "./Contact.css";

const contactDetails = [
  {
    label: "Email",
    value: "fonkemfran@gmail.com",
    link: "mailto:fonkemfran@gmail.com",
  },
  {
    label: "Phone",
    value: "+45 50130838",
    link: "tel:+4550130838",
  },
  {
    label: "LinkedIn",
    value: "Connect with me on LinkedIn",
    link: "https://www.linkedin.com/in/frank-fonkem-aminake-1714251b0",
  },
  {
    label: "Location",
    value: "Odense, Denmark",
    link: null,
  },
];

export default function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="contact-content">
        <div className="contact-heading">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Get in Touch</h2>
          <p>
            Interested in working together or discussing
            opportunities? Feel free to reach out.
          </p>
        </div>

        <div className="contact-details">
          {contactDetails.map((detail) => (
            <div className="contact-item" key={detail.label}>
              <span className="contact-label">
                {detail.label}
              </span>

              {detail.link ? (
                <a
                  href={detail.link}
                  target={
                    detail.label === "LinkedIn" ? "_blank" : undefined
                  }
                  rel={
                    detail.label === "LinkedIn"
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {detail.value}
                </a>
              ) : (
                <span className="contact-value">
                  {detail.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
