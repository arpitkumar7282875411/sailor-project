import React from 'react';
const contactDetails = [
  ["âŒ–", "Address", "A108 Adam Street, New York, NY 535022"],
  ["â˜Ž", "Call Us", "+1 5589 55488 55"],
  ["âœ‰", "Email Us", "info@example.com"]
];
export default function Contact() {
  return (
    <section id="contact" className="section"><div className="container">
      <div className="section-heading"><span className="eyebrow">LET'S TALK</span><h2>Contact</h2><p>Have a project in mind? We would love to hear about it.</p></div>
      <div className="contact-layout"><div className="contact-info">
        {contactDetails.map(([icon, label, value]) => <div className="contact-item" key={label}><span>{icon}</span><div><h3>{label}</h3><p>{value}</p></div></div>)}
        <div className="map-placeholder">SAILOR STUDIO Â· NEW YORK</div>
      </div>
      <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
        <div className="form-row"><input aria-label="Your name" placeholder="Your Name" /><input type="email" aria-label="Your email" placeholder="Your Email" /></div>
        <input aria-label="Subject" placeholder="Subject" /><textarea aria-label="Message" rows="5" placeholder="Message" />
        <button className="button button-red" type="submit">Send Message</button><small>Demo form only â€” messages are not sent.</small>
      </form></div>
    </div></section>
  );
}
