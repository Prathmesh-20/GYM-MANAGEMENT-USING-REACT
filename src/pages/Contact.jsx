function Contact() {
  return (
    <div className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-overlay">
          <h1>Contact FITNEX PRO</h1>

          <p>
            Have questions? We'd love to hear from you.
            Reach out and start your fitness journey today.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-container">

        {/* Left Side */}
        <div className="contact-info">

          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
            alt="Gym Interior"
          />

          <h2>Visit Our Fitness Center</h2>

          <div className="info-box">
            <h3>📍 Address</h3>

            <p>
              FITNEX PRO Fitness Center<br />
              245 Victory Avenue<br />
              Downtown Fitness District<br />
              New York, NY 10001
            </p>
          </div>

          <div className="info-box">
            <h3>📞 Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>

          <div className="info-box">
            <h3>📧 Email</h3>
            <p>info@fitnexpro.com</p>
          </div>

          <div className="info-box">
            <h3>⏰ Opening Hours</h3>
            <p>Monday - Friday: 5:00 AM - 11:00 PM</p>
            <p>Saturday: 6:00 AM - 10:00 PM</p>
            <p>Sunday: 7:00 AM - 8:00 PM</p>
          </div>

        </div>

        {/* Right Side */}
        <div className="contact-form-box">

          <h2>Send Us A Message</h2>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="text"
              placeholder="Phone Number"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </section>

      {/* Map Section */}
      <section className="map-section">

        <h2>Find Us</h2>

        <div className="map-box">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
            alt="Location Map"
          />
        </div>

      </section>

    </div>
  );
}

export default Contact;