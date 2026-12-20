import React from 'react';
const services = [
  ["â–£", "Lorem Ipsum"], ["â–¤", "Dolor Sitema"], ["â–¥", "Sed ut perspiciatis"],
  ["â–±", "Magni Dolores"], ["â—‡", "Nemo Enim"], ["âœ§", "Eiusmod Tempor"]
];

export default function Services() {
  return (
    <section id="services" className="section section-soft">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">WHAT WE DO</span><h2>Services</h2><p>We bring the right mix of ideas and expertise to every challenge.</p></div>
        <div className="service-grid">
          {services.map(([icon, title]) => (
            <article className="service-card" key={title}>
              <span className="service-icon">{icon}</span>
              <div><h3>{title}</h3><p>Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati.</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
