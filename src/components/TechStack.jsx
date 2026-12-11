import React from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK_CLUSTERS } from '../data/portfolioData';

export default function TechStack() {
  return (
    <section id="stack" className="py-4 py-md-5">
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
              // 03. TOOLS &amp; TECH STACK
            </span>
            <span className="badge badge-tech px-2 py-1">ENGINEERING</span>
          </div>

          {/* 2x2 Responsive Grid */}
          <div className="row g-3">
            {TECH_STACK_CLUSTERS.map((cluster) => (
              <div className="col-12 col-sm-6" key={cluster.title}>
                <div className="card terminal-card h-100">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center gap-2 mb-3">
                      <span className="material-symbols-outlined text-neon">
                        {cluster.icon}
                      </span>
                      <h3 className="font-headline h6 mb-0">{cluster.title}</h3>
                    </div>

                    <div className="d-flex flex-wrap gap-2">
                      {cluster.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className={`badge px-2 py-1 ${
                            skill.primary ? 'badge-tech-primary' : 'badge-tech'
                          }`}
                        >
                          {skill.name}
                        </span>
                      ))}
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