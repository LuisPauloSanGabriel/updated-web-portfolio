import React from 'react';

export default function Footer() {
  return (
    <footer className="py-4 border-top border-subtle surface-lowest">
      <div className="container">
        <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3 mb-3">
          <div className="font-mono-code text-neon fw-bold">&gt; LUIS.DEV</div>

          <a
            href="#overview"
            className="btn btn-surface btn-sm d-inline-flex align-items-center gap-1 px-3 py-1"
          >
            <span>Back to Top</span>
            <span className="material-symbols-outlined icon-sm">
              arrow_upward
            </span>
          </a>
        </div>

        <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2 p-3 border-top border-subtle">
          <div className="d-flex align-items-center gap-2">
            <span className="pulse-dot-wrapper ms-md-3 ms-3" aria-hidden="true">
              <span className="pulse-dot-ping"></span>
              <span className="pulse-dot-core"></span>
            </span>
            <span className="font-mono-label text-muted-variant">
              All systems operational &bull; Edge Rendered
            </span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <a
              href="https://github.com/LuisPauloSanGabriel"
              target="_blank"
              rel="noreferrer"
              className="font-mono-label text-outline text-decoration-none"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/luis-paulo-san-gabriel-4a0978318?original_referer=https%3A%2F%2Fgithub.com%2F"
              target="_blank"
              rel="noreferrer"
              className="font-mono-label text-outline text-decoration-none"
            >
              LinkedIn
            </a>
            <span className="font-mono-label text-outline">
              &copy; 2024 Luis Paulo San Gabriel
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}