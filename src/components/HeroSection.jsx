import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HERO_METRICS, HERO_PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="overview" className="py-4 py-md-5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* Live Availability Pill */}
          <div className="d-flex justify-content-center justify-content-md-start mb-3">
            <span className="badge badge-neon-soft d-inline-flex align-items-center gap-2 px-3 py-2">
              <span className="pulse-dot-wrapper" aria-hidden="true">
                <span className="pulse-dot-ping"></span>
                <span className="pulse-dot-core"></span>
              </span>
              <span>AVAILABLE FOR SELECT CONTRACTS &amp; ROLES</span>
            </span>
          </div>

          {/* Persona Card */}
          <div className="card terminal-card surface-low border-subtle">
            <div className="card-body p-4 p-md-5 text-center text-md-start">
              {/* Top Identity Row */}
              <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 mb-4">
                <div className="d-flex flex-column flex-md-row align-items-center gap-3 gap-md-4">
                  {/* Portrait Image with Verified SENIOR Badge */}
                  <div className="position-relative hero-portrait-wrapper flex-shrink-0 mb-2 mb-md-0">
                    {!imgError ? (
                      <img
                        src={HERO_PROFILE.portraitUrl}
                        alt={HERO_PROFILE.portraitAlt}
                        className="hero-portrait-img"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <div className="hero-portrait-box d-flex align-items-center justify-content-center">
                        AR_
                      </div>
                    )}

                    <span className="badge badge-neon hero-verified-badge px-2 py-1 d-inline-flex align-items-center gap-1">
                      <span className="material-symbols-outlined icon-sm">
                        verified
                      </span>
                      {/*<span>{HERO_PROFILE.badgeLabel}</span>*/}
                    </span>
                  </div>

                  {/* Name, Role Tag & Location */}
                  <div id="profile-details">
                    <div id="profile-role" className="font-mono-label text-neon mb-1">
                      // {HERO_PROFILE.roleTag}
                    </div>
                    <h2 id="profile-name" className="font-mono-code text-white fw-semibold mb-1">
                      {HERO_PROFILE.name} // {HERO_PROFILE.location}
                    </h2>
                    <div id="profile-status" className="font-mono-label text-outline">
                      STATUS: VERIFIED ARCHITECT
                    </div>
                  </div>
                </div>

                <span className="font-mono-label text-neon surface-container px-2 py-1 rounded border-subtle">
                  {HERO_PROFILE.timezone}
                </span>
              </div>

              {/* Headline & Bio */}
              <h1 className="font-headline display-6 fw-bold mb-3">
                {HERO_PROFILE.headline}
              </h1>
              <p className="font-body mb-4 col-12 col-lg-10 mx-auto mx-md-0">
                {HERO_PROFILE.bio}
              </p>

              {/* 3-Column Metrics Strip */}
              <div className="row g-2 g-sm-3 mb-4">
                {HERO_METRICS.map((metric) => (
                  <div className="col-4" key={metric.label}>
                    <div className="surface-container border-subtle rounded p-2 p-sm-3 text-center text-md-start h-100">
                      <div className="font-headline fs-4 fs-md-3 fw-bold text-neon  text-center">
                        {metric.value}
                      </div>
                      <div className="font-mono-label text-muted-variant  text-center">
                        {metric.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-md-start gap-2 gap-sm-3">
                <a
                  href="#featured"
                  className="btn btn-neon px-4 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <span>View Work</span>
                  <span className="material-symbols-outlined icon-sm">
                    arrow_downward
                  </span>
                </a>
                <a
                  href="#contact"
                  className="btn btn-surface px-4 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <span>Get in Touch</span>
                  <span className="material-symbols-outlined icon-sm">
                    send
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}