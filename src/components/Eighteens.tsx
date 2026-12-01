import React, { useState } from 'react';
import { EIGHTEENS } from '../eventConfig';

const Eighteens: React.FC = () => {
  const [active, setActive] = useState(EIGHTEENS[0].key);
  const list = EIGHTEENS.find((l) => l.key === active) ?? EIGHTEENS[0];

  return (
    <section id="eighteens" className="section eighteens-section">
      <div className="container eighteens-content">
        <h1 className="section-main-title">THE 18s</h1>
        <p className="section-subtitle">
          The loved ones who will share Nicole's most treasured moments.
        </p>

        <div className="eighteens-tabs" role="tablist">
          {EIGHTEENS.map((l) => (
            <button
              key={l.key}
              role="tab"
              aria-selected={l.key === active}
              className={`eighteens-tab ${l.key === active ? 'active' : ''}`}
              onClick={() => setActive(l.key)}
            >
              <span className="eighteens-tab-icon">{l.icon}</span>
              {l.title}
            </button>
          ))}
        </div>

        <div className="eighteens-card" role="tabpanel" key={list.key}>
          <div className="eighteens-card-label">XVIII</div>
          <h2 className="eighteens-card-title">{list.title}</h2>
          <ol className="eighteens-names">
            {list.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Eighteens;
