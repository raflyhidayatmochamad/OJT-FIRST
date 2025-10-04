import React from "react";
import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="socials">
        <span>🔗</span>
        <span>✉️</span>
        <span>📷</span>
        <span>▶️</span>
      </div>
      <div className="footer-links">
        <div>
          <h4>Use cases</h4>
          <p>UI design<br />UX design<br />Prototyping<br />Marketing</p>
        </div>
        <div>
          <h4>Explore</h4>
          <p>Design<br />Prototyping<br />Inspiration<br />Design systems</p>
        </div>
        <div>
          <h4>Resources</h4>
          <p>Blog<br />Best practices<br />Careers<br />Developer resources</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
