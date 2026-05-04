"use client";
import { useEffect, useState } from "react";
import AnimatedAvatar from "./AnimatedAvatar";

const footerLinks = {
  Design: ["UI/UX Design", "Prototyping", "Design Systems", "Branding"],
  Services: ["Freelance Work", "Consulting", "Audits", "Workshops"],
  Connect: ["LinkedIn", "Dribbble", "Behance", "GitHub"],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* Back-to-top button */}
      <button
        onClick={scrollToTop}
        className={`back-to-top ${showTop ? "visible" : ""}`}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>

      <footer
        style={{
          position: "relative",
          overflow: "hidden",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Gradient top edge */}
        <div className="gradient-divider" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />



        {/* Main footer content */}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "80px 24px 48px",
          }}
        >
          {/* Top CTA banner */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(168,85,247,0.08))",
              border: "1px solid rgba(124,58,237,0.2)",
              borderRadius: "24px",
              padding: "48px",
              marginBottom: "64px",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237c3aed' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                pointerEvents: "none",
              }}
            />
            <h3
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: "800",
                letterSpacing: "-0.03em",
                color: "#f8fafc",
                marginBottom: "12px",
                position: "relative",
              }}
            >
              Let&apos;s build your{" "}
              <span className="gradient-text">next big thing</span>
            </h3>
            <p
              style={{
                color: "#64748b",
                fontSize: "17px",
                marginBottom: "28px",
                position: "relative",
              }}
            >
              Available for freelance projects. Currently accepting new clients.
            </p>
            <a
              href="#contact"
              className="btn-glow"
              style={{ position: "relative" }}
            >
              <span>Start a Project</span>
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
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Footer columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr",
              gap: "48px",
              marginBottom: "48px",
            }}
            className="footer-grid"
          >
            {/* Brand column */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                <AnimatedAvatar size={38} />
                <span
                  style={{
                    fontSize: "17px",
                    fontWeight: "700",
                    color: "#f8fafc",
                  }}
                >
                  Mussavvir Ratul
                </span>
              </div>
              <p
                style={{
                  color: "#64748b",
                  fontSize: "14px",
                  lineHeight: "1.8",
                  maxWidth: "280px",
                  marginBottom: "24px",
                }}
              >
                UI/UX Designer crafting beautiful digital experiences that
                balance aesthetics with intuitive functionality.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className="pulse-dot" />
                <span style={{ color: "#4ade80", fontSize: "13px", fontWeight: "600" }}>
                  Available for work
                </span>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4
                  style={{
                    fontSize: "13px",
                    fontWeight: "700",
                    color: "#f8fafc",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    marginBottom: "20px",
                  }}
                >
                  {title}
                </h4>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        style={{
                          color: "#64748b",
                          textDecoration: "none",
                          fontSize: "14px",
                          transition: "color 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "#a78bfa";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color = "#64748b";
                        }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="gradient-divider" style={{ marginBottom: "32px" }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <p style={{ color: "#475569", fontSize: "14px" }}>
              © {currentYear}{" "}
              <span style={{ color: "#a78bfa", fontWeight: "600" }}>
                Mussavvir Ratul
              </span>
              . All rights reserved.
            </p>
            <p style={{ color: "#475569", fontSize: "14px" }}>
              Designed with love and few cups of coffee ☕
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
