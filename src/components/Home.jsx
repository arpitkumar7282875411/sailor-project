import React from 'react';
import { useState } from "react";

const slides = [
  { title: "Welcome to Sailor", text: "A fresh perspective for your business. We bring thoughtful strategy, creative ideas and digital expertise together to help your brand move forward.", image: "photo-1497366754035-f200968a6e72" },
  { title: "Ideas made meaningful", text: "Good work starts with listening. We turn your goals into clear experiences that connect with the people who matter.", image: "photo-1524758631624-e2822e304c36" },
  { title: "Make your next move", text: "From the first sketch to the final detail, we help ambitious teams make their ideas happen.", image: "photo-1497366811353-6870744d04b2" }
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];
  const changeSlide = (direction) => setActiveSlide((activeSlide + direction + slides.length) % slides.length);

  return (
    <section id="home" className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(16,24,32,.82), rgba(16,24,32,.35)), url(https://images.unsplash.com/${slide.image}?auto=format&fit=crop&w=1800&q=85)` }}>
      <button className="slider-arrow previous" onClick={() => changeSlide(-1)} aria-label="Previous slide">â€¹</button>
      <div className="container hero-content">
        <span className="eyebrow light">THINK Â· CREATE Â· GROW</span>
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
        <a className="button button-outline" href="#about">Read More <span>â†’</span></a>
        <div className="slider-dots">
          {slides.map((item, index) => <button key={item.title} className={index === activeSlide ? "active" : ""} onClick={() => setActiveSlide(index)} aria-label={`Show slide ${index + 1}`} />)}
        </div>
      </div>
      <button className="slider-arrow next" onClick={() => changeSlide(1)} aria-label="Next slide">â€º</button>
    </section>
  );
}
