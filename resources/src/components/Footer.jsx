export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-brand">
        <a href="/">
          <img
            className="footer-logo"
            src="/queenswood-cottage-logo.png"
            alt="Queenswood Cottage home"
            loading="lazy"
          />
        </a>
        <p className="footer-description">
          Set in the hills of Nuwara Eliya, Queenswood Cottage welcomes you
          with cosy timber rooms and warm Sri Lankan hospitality. Start the
          day on the veranda, take a stroll through the garden, and return
          to the cottage for a quiet evening after exploring the town.
        </p>
      </div>

      <nav className="footer-links" aria-label="Explore Queenswood Cottage">
        <h4>Explore</h4>
        <a href="/about">Our Story</a>
        <a href="/rooms">Rooms &amp; Suites</a>
        <a href="/gallery">Gallery</a>
      </nav>

      <div className="footer-links">
        <h4>Contact</h4>
        <p>124/1 Badulla Road, Nuwara Eliya, Sri Lanka</p>
        <a href="tel:+94522222000">+94 52 222 2000</a>
        <a href="mailto:queenswoodcottage@gmail.com">
          queenswoodcottage@gmail.com
        </a>
        <a href="/admin">Admin Login</a>
      </div>
      <div className="footer-extra">
  <nav className="footer-links" aria-label="Discover Queenswood Cottage">
    <h4>Discover</h4>
    <a href="/dining">Dining</a>
    <a href="/experiences">Experiences</a>
  </nav>

  <nav className="footer-links" aria-label="Hotel location">
    <h4>Find Us</h4>
    <a
      href="https://www.google.com/maps/search/?api=1&query=Queenswood+Cottage+124%2F1+Badulla+Road+Nuwara+Eliya"
      target="_blank"
      rel="noopener noreferrer"
    >
      View on Google Maps ↗
    </a>
  </nav>
</div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Queenswood Cottage.</span>
        <span>Designed and developed by Silicon Radon Networks</span>
      </div>
    </footer>
  );
}