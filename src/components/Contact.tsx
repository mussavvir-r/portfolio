"use client";
import { useEffect, useRef, useState } from "react";

const contactInfo = [
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: "Email",
    value: "hello@website",
    href: "mailto:hello@website",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Location",
    value: "Dhaka, Bangladesh",
    href: "#",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal, .reveal-left, .reveal-right");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: "120px 24px",
        position: "relative",
        overflow: "hidden",
        background: "rgba(10, 10, 26, 0.6)",
      }}
    >


      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Section label */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: "16px" }}>
          <span className="section-label">✦ Get in Touch</span>
        </div>
        <h2
          className="reveal"
          style={{
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: "800",
            lineHeight: "1.1",
            letterSpacing: "-0.03em",
            textAlign: "center",
            marginBottom: "16px",
          }}
        >
          Let&apos;s create something{" "}
          <span className="gradient-text">amazing</span>
        </h2>
        <p
          className="reveal"
          style={{
            textAlign: "center",
            color: "#64748b",
            fontSize: "17px",
            maxWidth: "520px",
            margin: "0 auto 64px",
            lineHeight: "1.7",
          }}
        >
          Have a project in mind? I&apos;d love to hear about it. Send me a
          message and let&apos;s bring your idea to life.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: Info */}
          <div className="reveal-left">
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "24px",
                padding: "40px",
                marginBottom: "24px",
              }}
            >
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: "700",
                  color: "#f8fafc",
                  marginBottom: "8px",
                }}
              >
                Ready to design something great?
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  marginBottom: "32px",
                }}
              >
                I&apos;m available for freelance projects and full-time roles.
                Response within 24 hours.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      textDecoration: "none",
                      transition: "transform 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform = "translateX(6px)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform = "translateX(0)";
                    }}
                  >
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "rgba(124,58,237,0.1)",
                        border: "1px solid rgba(124,58,237,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#a78bfa",
                        flexShrink: 0,
                      }}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "2px" }}>
                        {info.label}
                      </div>
                      <div style={{ fontSize: "15px", fontWeight: "600", color: "#f8fafc" }}>
                        {info.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "20px",
                padding: "28px",
              }}
            >
              <div style={{ fontSize: "14px", color: "#64748b", marginBottom: "16px", fontWeight: "500" }}>
                Find me on
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                {[
                  {
                    label: "LinkedIn",
                    href: "https://linkedin.com",
                    icon: (
                      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Dribbble",
                    href: "https://dribbble.com",
                    icon: (
                      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Behance",
                    href: "https://behance.net",
                    icon: (
                      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M1 6h5.5C8.4 6 10 7.6 10 9.5S8.4 13 6.5 13H1V6zm0 7h6c2.2 0 4 1.8 4 4s-1.8 4-4 4H1v-8zm6 0H5v4.5h2c1.1 0 2-.9 2-2s-.9-2.5-2-2.5zM5 10.5h1.5c.8 0 1.5-.7 1.5-1.5S7.3 7.5 6.5 7.5H5v3zm9.5-4.5h5v1.5h-5V6zm-.5 4c0-2.5 2-4.5 4.5-4.5S23 7.5 23 10v1h-7c0 1.4 1.1 2.5 2.5 2.5 1 0 1.8-.5 2.2-1.5h2.2C22.4 14 20.8 15 19 15c-2.8 0-5-2.2-5-5z" />
                      </svg>
                    ),
                  },
                  {
                    label: "GitHub",
                    href: "https://github.com",
                    icon: (
                      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label={social.label}
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal-right">
            <form
              onSubmit={handleSubmit}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "24px",
                padding: "40px",
              }}
            >
              {submitted ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "48px 0",
                  }}
                >
                  <div style={{ fontSize: "64px", marginBottom: "20px" }}>🎉</div>
                  <h3
                    style={{
                      fontSize: "22px",
                      fontWeight: "700",
                      color: "#f8fafc",
                      marginBottom: "8px",
                    }}
                  >
                    Message Sent!
                  </h3>
                  <p style={{ color: "#64748b" }}>
                    Thanks! I&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "16px",
                      marginBottom: "16px",
                    }}
                    className="form-cols"
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "13px",
                          fontWeight: "600",
                          color: "#64748b",
                          marginBottom: "8px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                        htmlFor="contact-name"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        className="contact-input"
                        placeholder="Your name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "13px",
                          fontWeight: "600",
                          color: "#64748b",
                          marginBottom: "8px",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                        }}
                        htmlFor="contact-email"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        className="contact-input"
                        placeholder="your@email.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: "24px" }}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: "600",
                        color: "#64748b",
                        marginBottom: "8px",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                      htmlFor="contact-message"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      className="contact-input"
                      placeholder="Tell me about your project..."
                      rows={6}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      required
                    />
                  </div>

                  <button type="submit" className="btn-glow" style={{ width: "100%", justifyContent: "center" }}>
                    <span>Send Message</span>
                    <svg
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ position: "relative", zIndex: 1 }}
                    >
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-cols { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
