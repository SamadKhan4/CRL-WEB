
import React, { useState } from 'react';
import { clientsData } from '../../data/about';
import './OurClients.css';

const clientImages = import.meta.glob(
  '../../assets/AboutUs/*',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

function getClientLogo(fileName) {
  const entry = Object.entries(clientImages).find(([path]) =>
    path.toLowerCase().includes(fileName.toLowerCase())
  );

  return entry?.[1] || null;
}

function ClientLogo({ client }) {
  const [imageError, setImageError] = useState(false);

  const logo = getClientLogo(client.logoFile);
  const isDPWorld = client.id === 3;

  return (
    <div
      className={`clients-logo-item ${
        isDPWorld ? 'clients-logo-item--dp' : ''
      }`}
    >
      {!imageError && logo ? (
        <img
          src={logo}
          alt={`${client.name} logo`}
          loading="lazy"
          onError={() => setImageError(true)}
          className={`clients-logo-image ${
            isDPWorld ? 'clients-logo-image--dp' : ''
          }`}
        />
      ) : (
        <span className="clients-logo-fallback">
          {client.initials}
        </span>
      )}
    </div>
  );
}

export function OurClients() {
  const repeatedClients = [...clientsData, ...clientsData];

  return (
    <section
      aria-labelledby="clients-heading"
      className="clients-section"
    >
      {/* HEADER */}
      <div className="clients-header">
        <span className="clients-eyebrow">
          <span />
          Our Network
        </span>

        <h2 id="clients-heading">
          Our <span>Clients</span>
        </h2>

        <p>
          Building strong logistics partnerships through
          reliability, efficient operations and a commitment
          to moving businesses forward.
        </p>

        <div className="clients-divider">
          <span />
          <i />
          <span />
        </div>
      </div>

      {/* CLIENT LOGO MARQUEE */}
      <div
        className="clients-marquee"
        aria-label="Our client logos"
      >
        <div className="clients-marquee-track">
          {repeatedClients.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              aria-hidden={index >= clientsData.length}
              className="clients-marquee-item"
            >
              <ClientLogo client={client} />
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM TEXT */}
      <div className="clients-bottom">
        <span />

        <p>
          Strong partnerships. Reliable movement. Better connections.
        </p>

        <span />
      </div>
    </section>
  );
}
