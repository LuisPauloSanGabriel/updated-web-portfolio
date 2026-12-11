import React from 'react';
import { motion } from 'framer-motion';
import { CLIENT_TESTIMONIALS } from '../data/portfolioData';

export default function ClientFeedback() {
  return (
    <section id="feedback" className="py-4 py-md-5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          {/* Section Header */}
          <div className="d-flex align-items-center justify-content-between mb-3">
            <span className="font-mono-label text-neon fw-semibold">
              // 04. CLIENT FEEDBACK
            </span>
            <span className="badge badge-neon-soft px-2 py-1">★ 5.0</span>
          </div>

          <div className="row g-3 g-md-4">
            {CLIENT_TESTIMONIALS.map((item) => (
              <div className="col-12 col-lg-4" key={item.id}>
                <div className="card terminal-card h-100">
                  <div className="card-body p-4 d-flex flex-column">
                    {/* 5 Neon Stars */}
                    <div
                      className="d-flex align-items-center gap-1 text-neon mb-3"
                      aria-label="5 out of 5 stars"
                    >
                      <span className="font-mono-code">★★★★★</span>
                    </div>

                    {/* Quote */}
                    <p className="font-body mb-4 flex-grow-1">
                      &ldquo;{item.quote}&rdquo;
                    </p>

                    {/* Client Identity */}
                    <div className="d-flex align-items-center gap-3 p-3 border-top border-subtle">
                      <div className="avatar-ring rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                        {item.initials}
                      </div>
                      <div>
                        <div className="font-headline fw-semibold text-white small">
                          {item.name}
                        </div>
                        <div className="font-mono-label text-outline">
                          {item.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}