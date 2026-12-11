import React from 'react';
import { motion } from 'framer-motion';
import { FEATURED_PROJECT } from '../data/portfolioData';

export default function FeaturedWork() {
  return (
    <section id="featured" className="py-4 py-md-5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          {/* Section Header */}
          <div className="d-flex align-items-center justify-content-between mb-3">
            <span className="font-mono-label text-neon fw-semibold">
              // 01. FEATURED WORK
            </span>
            <span className="badge badge-neon px-2 py-1">FLAGSHIP</span>
          </div>

          {/* Terminal Window Card */}
          <div className="card terminal-card">
            <div className="card-header terminal-window-bar d-flex align-items-center justify-content-between py-2 px-3">
              <div className="d-flex align-items-center gap-2">
                <span className="window-dot window-dot-red"></span>
                <span className="window-dot window-dot-yellow"></span>
                <span className="window-dot window-dot-green"></span>
                <span className="font-mono-code text-muted-variant ms-2">
                  {FEATURED_PROJECT.windowTitle}
                </span>
              </div>
              <span className="badge badge-neon-soft px-2 py-1">
                ● {FEATURED_PROJECT.status}
              </span>
            </div>

            <div className="card-body p-4">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                <h2 className="font-headline h3 mb-0">
                  {FEATURED_PROJECT.title}
                </h2>
                <span className="badge badge-tech px-2 py-1">
                  {FEATURED_PROJECT.version}
                </span>
              </div>

              <p className="font-body mb-4">{FEATURED_PROJECT.description}</p>

              {/* Impact Metric Callout */}
              <div className="impact-callout p-3 mb-4 d-flex align-items-center gap-2">
                <span className="material-symbols-outlined text-neon">
                  bolt
                </span>
                <span className="font-mono-code text-white fw-semibold">
                  {FEATURED_PROJECT.impact}
                </span>
              </div>

              {/* Tech Stack Badges */}
              <div className="d-flex flex-wrap gap-2">
                {FEATURED_PROJECT.tags.map((tag) => (
                  <span key={tag} className="badge badge-tech px-2 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="card-footer surface-lowest border-top border-subtle d-flex flex-column flex-sm-row gap-2 p-3 px-4">
              <a
                href={FEATURED_PROJECT.liveUrl}
                className="btn btn-neon px-3 py-2 d-inline-flex align-items-center justify-content-center gap-2" target="_blank"
              >
                <span className="material-symbols-outlined icon-sm">
                  open_in_new
                </span>
                <span>Live Demo</span>
              </a>
              <a
                href={FEATURED_PROJECT.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-surface px-3 py-2 d-inline-flex align-items-center justify-content-center gap-2"
              >
                <span className="material-symbols-outlined icon-sm">
                  code
                </span>
                <span>Repository</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}