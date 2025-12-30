const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section">
          <h3>📚 BookStore</h3>
          <p>Your one-stop shop for knowledge, stories, and inspiration.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Books</li>
            <li>New Arrivals</li>
            <li>Reviews</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@bookstore.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 BookStore | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
