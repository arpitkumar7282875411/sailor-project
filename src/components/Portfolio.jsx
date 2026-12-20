import React from 'react';
import { useState } from "react";

const projects = [
  ["Brand identity", "APP", "photo-1523729775685-9f2e4a4b4f7f"],
  ["Creative workspace", "WEB", "photo-1497366754035-f200968a6e72"],
  ["Product story", "CARDS", "photo-1542291026-7eec264c27ff"],
  ["Studio notes", "APP", "photo-1455390582262-044cagd"],
  ["Digital craft", "WEB", "photo-1467232004584-a241de8bcf5d"],
  ["A new perspective", "CARDS", "photo-1494438639946-1ebd1d20bf85"]
];
const filters = ["ALL", "APP", "CARDS", "WEB"];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const visibleProjects = projects.filter((project) => activeFilter === "ALL" || project[1] === activeFilter);

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">OUR WORK</span><h2>Portfolio</h2><p>A selection of projects shaped by curiosity and collaboration.</p></div>
        <div className="portfolio-filters">
          {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "selected" : ""} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <div className="portfolio-grid">
          {visibleProjects.map(([title, category, image]) => (
            <article className="portfolio-card" key={title}>
              <img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=850&q=80`} alt={title} />
              <div className="portfolio-caption"><small>{category}</small><h3>{title}</h3></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
