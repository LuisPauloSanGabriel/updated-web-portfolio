import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECT_CATEGORIES, RECENT_PROJECTS } from '../data/portfolioData';

export default function RecentProjects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? RECENT_PROJECTS
      : RECENT_PROJECTS.filter((proj) => proj.category === selectedCategory);

  return (
    <section id="projects" className="py-4 py-md-5">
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
              // 02. RECENT PROJECTS
            </span>
            <span className="badge badge-tech px-2 py-1">
              {filteredProjects.length} Selected
            </span>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="d-flex flex-wrap gap-2 mb-4"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`btn btn-sm px-3 py-1 ${
                    isActive ? 'btn-neon' : 'btn-surface'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Project Cards Grid */}
          <div className="row g-3 g-md-4">
            {filteredProjects.map((project) => (
              <div className="col-12 col-lg-4" key={project.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="card terminal-card h-100"
                >
                  <div className="card-body p-4 d-flex flex-column">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span className="font-mono-label text-neon">
                        {project.code}
                      </span>
                      <a
                        href={project.url}
                        className="text-muted-variant text-decoration-none"
                        aria-label={`Inspect ${project.title}`}
                        target="_blank"
                      >
                        <span className="material-symbols-outlined icon-sm">
                          north_east
                        </span>
                      </a>
                    </div>

                    <h3 className="font-headline h5 mb-2">{project.title}</h3>
                    <p className="font-body mb-4 flex-grow-1">
                      {project.description}
                    </p>

                    <div className="d-flex flex-wrap gap-1">
                      {project.tags.map((tag) => (
                        <span key={tag} className="badge badge-tech px-2 py-1">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}