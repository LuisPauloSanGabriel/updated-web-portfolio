import React from 'react';
import { NAV_SECTIONS } from '../data/portfolioData';

export default function BottomDockNav({ activeSection, onSelectSection }) {
  const dockItems = NAV_SECTIONS.filter((item) => item.id !== 'featured');

  return (
    <nav
      className="navbar fixed-bottom glass-dock py-2 d-lg-none"
      aria-label="Mobile dock navigation"
    >
      <div className="container">
        <div className="d-flex justify-content-around align-items-center w-100">
          {dockItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => onSelectSection(item.id)}
                className={`dock-link d-flex flex-column align-items-center gap-1 ${
                  isActive ? 'active' : ''
                }`}
              >
                <span className="material-symbols-outlined icon-sm">
                  {item.icon}
                </span>
                <span>{item.dockLabel}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}