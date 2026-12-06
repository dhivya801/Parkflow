import React from "react";
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
     <div className="footer-brand">
        <h3>
          ParkFlow <span>●</span>
        </h3>
        <p>Smart parking. Smooth journeys.</p>
        <div className="footer-badges">
          <span>🔒 Secure</span>
          <span>⚡ Real-time</span>
          <span>🕒 24/7</span>
        </div>
      </div>
      <div className="footer-links">
        <h4>QUICK INFO</h4>
        <p>📊 Live dashboard</p>
        <p>🅿️ Slot monitoring</p>
        <p>🚗 Vehicle entry &amp; exit</p>
      </div>
      <div className="footer-right">
        <span>● All systems operational</span>
        <p className="footer-version">Version 1.0.0</p>
        <p>© {year} ParkFlow Management</p>
        <p className="footer-made">Made with ❤️ for easy parking</p>
      </div>
    </footer>
  );
}

export default Footer;