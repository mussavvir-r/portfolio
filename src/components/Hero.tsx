"use client";
import { useEffect, useState } from "react";

const roles = [
  "UI/UX Designer",
  "Product Designer",
  "Visual Storyteller",
  "Creative Developer",
  "Design Systems Lead",
];

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 40);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <>

      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "80px",
        }}
      >
        {/* Content */}
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Badge */}
          <div className="hero-badge">
            <span className="pulse-dot" />
            <span>Available for freelance work</span>
          </div>

          {/* Main heading */}
          <h1
            className="hero-title"
            style={{
              fontSize: "clamp(52px, 8vw, 96px)",
              fontWeight: "900",
              lineHeight: "1.05",
              letterSpacing: "-0.04em",
              marginBottom: "12px",
            }}
          >
            <span style={{ color: "#f8fafc" }}>Hey This is </span>
            <br />
            <span className="gradient-text">Mussavvir Ratul</span>
          </h1>

          {/* Typing role */}
          <div
            className="hero-subtitle"
            style={{
              fontSize: "clamp(22px, 4vw, 36px)",
              fontWeight: "600",
              color: "#94a3b8",
              marginBottom: "24px",
              minHeight: "50px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "4px",
            }}
          >
            <span style={{ color: "#a78bfa" }}>{displayText}</span>
            <span className="typing-cursor" />
          </div>

          {/* Description */}
          <p
            className="hero-subtitle"
            style={{
              fontSize: "18px",
              color: "#64748b",
              maxWidth: "560px",
              margin: "0 auto 44px",
              lineHeight: "1.7",
              animationDelay: "0.5s",
            }}
          >
            I craft pixel-perfect digital experiences that balance beautiful
            aesthetics with intuitive functionality. Let&apos;s build something
            that users will love.
          </p>

          {/* CTA buttons */}
          <div
            className="hero-actions"
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a href="#projects" className="btn-glow">
              <span>View My Work</span>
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
            <a href="#contact" className="btn-outline">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Let&apos;s Talk
            </a>
          </div>

          {/* Scroll indicator */}
          <div
            style={{
              marginTop: "80px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              color: "#64748b",
              fontSize: "13px",
              animation: "fadeSlideUp 0.8s ease 1s forwards",
              opacity: 0,
            }}
          >
            <span>Scroll to explore</span>
            <div
              style={{
                width: "24px",
                height: "40px",
                borderRadius: "12px",
                border: "1.5px solid rgba(255,255,255,0.15)",
                display: "flex",
                justifyContent: "center",
                paddingTop: "6px",
              }}
            >
              <div
                style={{
                  width: "4px",
                  height: "8px",
                  borderRadius: "2px",
                  background: "#7c3aed",
                  animation: "scrollDot 2s ease-in-out infinite",
                }}
              />
            </div>
          </div>
        </div>
      </section>



      <style>{`
        @keyframes scrollDot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(14px); opacity: 0.3; }
        }
      `}</style>
    </>
  );
}
