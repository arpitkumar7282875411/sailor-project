import React from 'react';
const points = [
  "Ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit.",
  "Ullamco laboris nisi ut aliquip ex ea commodo consequat."
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-layout">
        <div className="about-copy">
          <span className="eyebrow">WHO WE ARE</span>
          <h2>EUM IPSAM LABORUM DELENITI VELITENA</h2>
          <p className="intro-text">Voluptatem dignissimos provident quasi corporis voluptates sit assumenda.</p>
          <p>We believe strong brands are built through clear thinking, honest collaboration and creative courage. Our team works across strategy, design and digital experiences to help businesses find their voice.</p>
          <ul className="check-list">
            {points.map((point) => <li key={point}><span>âœ“</span>{point}</li>)}
          </ul>
          <p>Every project is an opportunity to make something useful, thoughtful and memorable.</p>
        </div>
        <div className="about-images">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85" alt="Team collaborating" />
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=85" alt="Colleagues working together" />
        </div>
      </div>
    </section>
  );
}
