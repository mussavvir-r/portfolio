"use client";
import { useEffect, useRef } from "react";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "40+", label: "Projects Completed" },
  { value: "25+", label: "Happy Clients" },
  { value: "10+", label: "Design Awards" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        padding: "120px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >


      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section label */}
        <div className="reveal" style={{ marginBottom: "16px" }}>
          <span className="section-label">✦ About Me</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left: Text */}
          <div>
            <h2
              className="reveal"
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: "800",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
                marginBottom: "28px",
              }}
            >
              Designing experiences
              <br />
              <span className="gradient-text">people remember</span>
            </h2>
            <p
              className="reveal"
              style={{
                fontSize: "17px",
                color: "#94a3b8",
                lineHeight: "1.8",
                marginBottom: "20px",
              }}
            >
              I&apos;m <strong style={{ color: "#f8fafc" }}>Mussavvir Ratul</strong>, a
              UI/UX Designer who bridges the gap between business goals and user
              needs. I believe great design is invisible — it just works.
            </p>
            <p
              className="reveal"
              style={{
                fontSize: "17px",
                color: "#64748b",
                lineHeight: "1.8",
                marginBottom: "36px",
              }}
            >
              From initial wireframes to high-fidelity prototypes, I&apos;m involved
              in every step of the design process — conducting user research,
              defining information architecture, and building cohesive design
              systems that scale.
            </p>

            {/* Qualities */}
            <div
              className="reveal"
              style={{ display: "flex", flexDirection: "column", gap: "14px" }}
            >
              {[
                { icon: "🎨", text: "Human-centered design approach" },
                { icon: "⚡", text: "Fast iterations & pixel-perfect delivery" },
                { icon: "🔬", text: "Data-driven UX decisions" },
                { icon: "🤝", text: "Collaborative cross-functional work" },
              ].map((item) => (
                <div
                  key={item.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "#94a3b8",
                    fontSize: "15px",
                  }}
                >
                  <span
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: "rgba(124,58,237,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </span>
                  {item.text}
                </div>
              ))}
            </div>

            <div
              className="reveal"
              style={{ display: "flex", gap: "16px", marginTop: "36px", flexWrap: "wrap" }}
            >
              <a href="#projects" className="btn-glow">
                <span>View Portfolio</span>
              </a>
              <a
                href="#contact"
                className="btn-outline"
                style={{ fontSize: "14px" }}
              >
                Download CV
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Avatar + floating badges */}
          <div
            className="reveal-right"
            style={{ position: "relative", display: "flex", justifyContent: "center" }}
          >
            {/* Avatar */}
            <div
              style={{
                width: "320px",
                height: "320px",
                borderRadius: "30px",
                background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(168,85,247,0.1))",
                border: "1px solid rgba(124,58,237,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "120px",
                position: "relative",
                zIndex: 1,
              }}
            >
              🎨
            </div>

            {/* Floating badge: Figma */}
            <div
              style={{
                position: "absolute",
                top: "-20px",
                right: "10px",
                background: "rgba(5,5,16,0.9)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: "14px",
                padding: "12px 18px",
                backdropFilter: "blur(16px)",
                animation: "floatBadge 4s ease-in-out infinite",
                zIndex: 2,
              }}
            >
              <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "2px" }}>Tool of choice</div>
              <div style={{ fontSize: "15px", fontWeight: "700", color: "#f8fafc" }}>✦ Figma Pro</div>
            </div>

            {/* Floating badge: Rating */}
            <div
              style={{
                position: "absolute",
                bottom: "0px",
                left: "0px",
                background: "rgba(5,5,16,0.9)",
                border: "1px solid rgba(124,58,237,0.3)",
                borderRadius: "14px",
                padding: "12px 18px",
                backdropFilter: "blur(16px)",
                animation: "floatBadge 4s ease-in-out infinite 2s",
                zIndex: 2,
              }}
            >
              <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "2px" }}>Client satisfaction</div>
              <div style={{ fontSize: "15px", fontWeight: "700", color: "#f8fafc" }}>⭐ 5.0 Rating</div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginTop: "80px",
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="stat-card reveal"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                style={{
                  fontSize: "clamp(36px, 5vw, 52px)",
                  fontWeight: "900",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  marginBottom: "8px",
                }}
                className="gradient-text"
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "14px", color: "#64748b", fontWeight: "500" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes floatBadge {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
