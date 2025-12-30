const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-overlay">
        <h2>Contact Us</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="tel" placeholder="Your Phone" />
          <textarea placeholder="Your Message" rows="4"></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <p>📧 support@bookstore.com</p>
          <p>📞 +91 98765 43210</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
