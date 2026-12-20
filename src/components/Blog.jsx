import React from 'react';
const posts = [
  ["Creative thinking", "How small ideas can make a big difference", "photo-1455390582262-044cagd"],
  ["Design notes", "A thoughtful approach to better experiences", "photo-1497366811353-6870744d04b2"],
  ["Team stories", "Why collaboration changes the way we work", "photo-1521737711867-e3b97375f902"]
];
export default function Blog() {
  return (
    <section id="blog" className="section section-soft"><div className="container">
      <div className="section-heading"><span className="eyebrow">FROM THE JOURNAL</span><h2>Recent Posts</h2><p>Thoughts, stories and ideas from our corner of the internet.</p></div>
      <div className="blog-grid">{posts.map(([tag, title, image]) => <article className="blog-card" key={title}><img src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=800&q=85`} alt={title} /><div><span>{tag}</span><h3>{title}</h3><a href="#contact">Read more â†’</a></div></article>)}</div>
    </div></section>
  );
}
