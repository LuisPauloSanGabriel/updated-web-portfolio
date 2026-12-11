import React from 'react';
import { NAV_SECTIONS } from '../data/portfolioData';

export default function StickySubNav({ activeSection, onSelectSection }) {
  return (
    <nav
      className="sticky-top glass-subnav py-2 d-none  d-lg-block"
      aria-label="Portfolio section navigation"
    >
      <div className="container">
        <div className="d-flex align-items-center justify-content-between gap-2">
          <ul className="nav nav-pills flex-nowrap subnav-scroll gap-1 mx-auto">
            {NAV_SECTIONS.map((item) => (
              <li className="nav-item" key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => onSelectSection(item.id)}
                  className={`nav-link subnav-pill ${
                    activeSection === item.id ? 'active' : ''
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

{/*          <div className="d-none d-sm-flex align-items-center gap-2 flex-shrink-0">
            <span className="badge badge-neon-soft px-2 py-1">
              ● Available For Q2
            </span>
          </div>*/}
        </div>
      </div>
    </nav>
  );
}