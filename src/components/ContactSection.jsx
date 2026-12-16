import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Notyf } from 'notyf';
import { CONTACT_CHANNELS } from '../data/portfolioData';

export default function ContactSection() {

  const notyf = new Notyf();

  const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    brief: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    try{
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: formData.subject,
                name: formData.fullName,
                email: formData.email,
                message: formData.brief,
            }),
        });
        const result = await response.json();

        if (result.success) {
            console.log(result);
            notyf.success("Message Sent!");
            setIsLoading(false);
            setSubmitted(true);
        }

    } catch (error) {
        console.log(error);
        notyf.error("Failed to send message.");
        setIsLoading(false);
    }

    
  };

  return (
    <section id="contact" className="py-4 py-md-5">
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
              // 05. INITIATE CONTACT
            </span>
            <span className="badge badge-neon-soft px-2 py-1">
              DIRECT CHANNEL
            </span>
          </div>

          <div className="row g-4">
            {/* Contact Form Card */}
            <div className="col-12 col-lg-7">
              <div className="card terminal-card h-100">
                <div className="card-body p-4">
                  {submitted ? (
                    <div className="impact-callout p-4 my-2">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-neon">
                          check_circle
                        </span>
                        <h3 className="font-headline h5 mb-0 text-white">
                          Transmission Received
                        </h3>
                      </div>
                      <p className="font-body mb-3">
                        Thanks, {formData.fullName || 'Partner'}. Your
                        architecture brief has been logged into the priority
                        queue. Expect a response at{' '}
                        <span className="text-neon">{formData.email}</span>{' '}
                        within 24 hours.
                      </p>
                      <button
                        type="button"
                        className="btn btn-surface btn-sm px-3 py-2"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            fullName: '',
                            email: '',
                            subject: '',
                            brief: '',
                          });
                        }}
                      >
                        Send Another Transmission
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label
                          htmlFor="fullName"
                          className="form-label font-mono-label text-muted-variant"
                        >
                          // Full Name
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          className="form-control terminal-input"
                          placeholder="Jane Doe"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label
                          htmlFor="email"
                          className="form-label font-mono-label text-muted-variant"
                        >
                          // Electronic Mail
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control terminal-input"
                          placeholder="jane@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="mb-3">
                        <label
                          htmlFor="subject"
                          className="form-label font-mono-label text-muted-variant"
                        >
                          // EMAIL SUBJECT
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          className="form-control terminal-input"
                          placeholder="Collaboration"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label
                          htmlFor="brief"
                          className="form-label font-mono-label text-muted-variant"
                        >
                          // Project Brief &amp; Architecture Notes
                        </label>
                        <textarea
                          id="brief"
                          name="brief"
                          rows="4"
                          className="form-control terminal-input"
                          placeholder="Outline your timeline, current stack, and core technical goals..."
                          value={formData.brief}
                          onChange={handleChange}
                          required
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-neon w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                      >
                        <span>Send Message &rarr;</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* 2x2 Direct Contact Channels */}
            <div className="col-12 col-lg-5">
              <div className="row g-3">
                {CONTACT_CHANNELS.map((channel) => (
                  <div className="col-12 col-md-6" key={channel.label}>
                    <a
                      href={channel.href}
                      className="card terminal-card text-decoration-none"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="card-body p-3 p-sm-4 d-flex flex-column">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <span className="material-symbols-outlined text-neon icon-lg">
                            {channel.icon}
                          </span>
                          <span className="material-symbols-outlined icon-sm text-outline">
                            north_east
                          </span>
                        </div>
                        <div>
                          <div className="font-headline fw-semibold text-white mb-1">
                            {channel.label}
                          </div>
                          <div className="font-mono-code text-muted-variant text-break">
                            {channel.handle}
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}