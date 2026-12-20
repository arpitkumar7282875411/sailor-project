import React from 'react';
const plans = [
  ["Free", "$0", "A simple place to start"],
  ["Business", "$29", "For teams ready to grow"],
  ["Professional", "$59", "For ambitious projects"]
];
export default function Pricing() {
  return (
    <section id="pricing" className="section"><div className="container">
      <div className="section-heading"><span className="eyebrow">SIMPLE PLANS</span><h2>Pricing</h2><p>Choose a starting point that fits the way you work.</p></div>
      <div className="pricing-grid">{plans.map(([name, price, description], index) => <article className={index === 1 ? "price-card featured" : "price-card"} key={name}>
        <h3>{name}</h3><p>{description}</p><div className="price">{price}<small> / month</small></div>
        <ul><li>Basic project overview</li><li>Team collaboration</li><li>Community support</li></ul><a className="button button-outline-red" href="#contact">Get Started</a>
      </article>)}</div>
    </div></section>
  );
}
