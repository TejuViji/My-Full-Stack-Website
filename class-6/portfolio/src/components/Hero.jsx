import { FiDownload } from "react-icons/fi";
import { portfolioData } from "../data/portfolioData";

// This function renders the introduction and resume download button.
export function Hero() {
  // This code reads the profile and builds the initial used as a fallback.
  const initial = portfolioData.name.charAt(0).toUpperCase();

  return (
    <section className="hero section-shell" id="top">
      <div className="hero-portrait" aria-label="Portfolio portrait">
        {portfolioData.profileImage ? (
          // This image is shown when an approved portrait is available.
          <img
            src={portfolioData.profileImage}
            alt={`Portrait of ${portfolioData.name}`}
          />
        ) : (
          // This fallback is not a photo; it prevents a missing image from appearing.
          <span aria-hidden="true">{initial}</span>
        )}
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Portfolio</p>
        <h1>{portfolioData.name}</h1>
        <p className="headline">{portfolioData.headline}</p>
        <p className="introduction">{portfolioData.introduction}</p>
        {/* This link downloads the public resume PDF. */}
        <a className="primary-button" href={portfolioData.resumeFile} download>
          <FiDownload aria-hidden="true" />
          Download Resume
        </a>
      </div>
    </section>
  );
}
