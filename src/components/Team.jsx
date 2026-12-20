import React from 'react';
const members = [
  ["Alex Morgan", "Creative Director", "photo-1500648767791-00dcc994a43e"],
  ["Sarah Johnson", "Product Designer", "photo-1534528741775-53994a69daeb"],
  ["David Smith", "Project Manager", "photo-1506794778202-cad84cf45f1d"],
  ["Emily Davis", "Marketing Lead", "photo-1544005313-94ddf0286df2"]
];
export default function Team() {
  return (
    <section id="team" className="section section-soft"><div className="container">
      <div className="section-heading"><span className="eyebrow">THE PEOPLE BEHIND THE WORK</span><h2>Our Team</h2><p>A small team with big ideas and a shared love for good work.</p></div>
      <div className="team-grid">{members.map(([name, role, image]) => <article className="team-card" key={name}><img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=600&q=85`} alt={name} /><div><h3>{name}</h3><span>{role}</span></div></article>)}</div>
    </div></section>
  );
}
