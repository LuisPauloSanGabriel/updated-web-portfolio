import React from 'react';
import dev_arch from '../assets/dev_arch.png';

export default function TopHeader({ activeSection, onOpenTerminal }) {
  return (
    <header className="navbar navbar-dark fixed-top glass-header py-2">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between w-100">
          {/* Left: Brand Logo + DEV_ARCH + Live Availability */}
          <a
            href="#overview"
            className="d-flex align-items-center gap-1 text-decoration-none"
          >
            <img src={dev_arch} width={50} height={50}/>
{/*            <span className="badge badge-neon px-2 py-1 d-inline-flex align-items-center">
              <span className="material-symbols-outlined icon-sm">terminal</span>
            </span>*/}
            <span className="font-headline fw-bold fs-6 text-white mb-0">
              DEV_ARCH
            </span>
            {/*<span className="d-inline-flex align-items-center gap-2 ms-2 px-2 py-1 rounded-pill surface-low border-subtle">
              <span className="pulse-dot-wrapper" aria-hidden="true">
                <span className="pulse-dot-ping"></span>
                <span className="pulse-dot-core"></span>
              </span>
              <span className="font-mono-label text-neon">Available Q2</span>
            </span>*/}
          </a>

          {/* Right: Breadcrumb, Interactive Terminal Trigger & Avatar */}
          <div className="d-flex align-items-center gap-2 gap-sm-3">
            <span className="d-none d-sm-flex font-mono-label text-outline">
              // {activeSection}
            </span>

            <button
              type="button"
              className="btn btn-surface btn-sm d-inline-flex align-items-center gap-1 px-2 py-1"
              onClick={onOpenTerminal}
              aria-label="Open Quick Terminal Info"
              title="Open Quick Terminal"
            >
              <span className="material-symbols-outlined icon-sm text-neon">
                terminal
              </span>
              <span className="d-none d-md-inline font-mono-label">CLI</span>
            </button>

            <a
              href="#contact"
              className="avatar-ring d-inline-flex align-items-center justify-content-center text-decoration-none"
              title="Alex Rivera — Direct Contact"
            >
              LP
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}