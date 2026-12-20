import React from 'react';
const clients = ["LUMIERE", "NORTHSTAR", "VERTEX", "CIRCLE", "MOTION", "FOLIO"];
export default function Clients() {
  return <section className="clients-strip"><div className="container client-list">{clients.map((client) => <span key={client}>{client}</span>)}</div></section>;
}
