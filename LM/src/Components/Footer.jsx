import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <p>
            Making knowledge accessible to everyone through our modern
            library management system.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>About Us</li>
            <li>Contact</li>
            <li>Help Center</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Legal</h3>
          <ul>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Policy</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Connect With Us</h3>
        </div>

      </div>

      <div className="footer-bottom">
        © 2024 LibraryConnect. All rights reserved.
      </div>
    </footer>
  );
};

