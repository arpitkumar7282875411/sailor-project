import React from 'react';
const usefulLinks = ["Home", "About us", "Services", "Terms of service", "Privacy policy"];
const services = ["Web Design", "Web Development", "Product Management", "Marketing", "Graphic Design"];
export default function Footer() {
  return (
    <footer className="site-footer"><div className="container footer-grid">
      <div><h2>Sailor</h2><p>A108 Adam Street<br />NY 535022, USA</p><p>Phone: +1 5589 55488 55<br />Email: info@example.com</p><div className="social-links"><a href="#home">ð•</a><a href="#home">f</a><a href="#home">â—Ž</a><a href="#home">in</a></div></div>
      <div><h3>Useful Links</h3>{usefulLinks.map((item) => <a className="footer-link" href="#home" key={item}>{item}</a>)}</div>
      <div><h3>Our Services</h3>{services.map((item) => <a className="footer-link" href="#services" key={item}>{item}</a>)}</div>
      <div><h3>Our Newsletter</h3><p>Occasional notes, news and ideas from our team.</p><form className="newsletter" onSubmit={(event) => event.preventDefault()}><input type="email" aria-label="Email address" /><button type="submit">Subscribe</button></form></div>
    </div><div className="copyright"><div className="container">Â© Copyright <strong>Sailor</strong>. All Rights Reserved <span>React practice recreation</span></div></div></footer>
  );
}
