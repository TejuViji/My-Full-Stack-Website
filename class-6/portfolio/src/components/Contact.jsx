import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

// This function renders only approved contact and profile links.
export function Contact() {
  // This icon lookup selects a simple icon for a known contact type.
  function getIcon(type) {
    if (type === "email") return <FiMail aria-hidden="true" />;
    if (type === "github") return <FiGithub aria-hidden="true" />;
    if (type === "linkedin") return <FiLinkedin aria-hidden="true" />;
    return null;
  }

  return (
    <section className="section-shell" id="contact">
      <div className="section-heading">
        <h2>{portfolioData.contactHeading}</h2>
        {portfolioData.contact.length === 0 && (
          <p className="empty-note">Public contact links will be added when approved.</p>
        )}
      </div>
      {portfolioData.contact.length > 0 && (
        <div className="contact-links">
          {portfolioData.contact.map((link) => (
            // This link opens an approved public contact destination.
            <a
              key={link.url}
              href={link.url}
              target={link.type === "email" ? undefined : "_blank"}
              rel={link.type === "email" ? undefined : "noopener noreferrer"}
            >
              {getIcon(link.type)}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
