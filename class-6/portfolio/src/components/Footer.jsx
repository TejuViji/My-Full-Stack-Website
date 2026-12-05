import { portfolioData } from "../data/portfolioData";

// This function renders the simple bottom footer.
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-shell">
        <p>{portfolioData.footerText}</p>
      </div>
    </footer>
  );
}
