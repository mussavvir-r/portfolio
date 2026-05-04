"use client";
import { useEffect, useRef } from "react";

const skillGroups = [
  {
    category: "Design",
    icon: "🎨",
    color: "#7c3aed",
    skills: [
      { name: "Figma", level: 95 },
      { name: "Adobe XD", level: 88 },
      { name: "Prototyping", level: 92 },
      { name: "Design Systems", level: 90 },
      { name: "Motion Design", level: 78 },
    ],
  },
  {
    category: "UX Research",
    icon: "🔬",
    color: "#a855f7",
    skills: [
      { name: "User Interviews", level: 90 },
      { name: "Usability Testing", level: 87 },
      { name: "Persona Creation", level: 93 },
      { name: "Journey Mapping", level: 85 },
      { name: "A/B Testing", level: 80 },
    ],
  },
  {
    category: "Development",
    icon: "💻",
    color: "#06b6d4",
    skills: [
      { name: "HTML / CSS", level: 85 },
      { name: "React / Next.js", level: 75 },
      { name: "Tailwind CSS", level: 82 },
      { name: "Framer Motion", level: 72 },
      { name: "Git / GitHub", level: 78 },
    ],
  },
  {
    category: "Soft Skills",
    icon: "🤝",
    color: "#ec4899",
    skills: [
      { name: "Communication", level: 95 },
      { name: "Problem Solving", level: 92 },
      { name: "Team Leadership", level: 88 },
      { name: "Agile / Scrum", level: 85 },
      { name: "Mentoring", level: 80 },
    ],
  },
];



export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reveal elements
            const reveals = entry.target.querySelectorAll(".reveal, .reveal-left, .reveal-right");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
            // Animate skill bars
            const bars = entry.target.querySelectorAll<HTMLElement>(".skill-bar-fill");
            bars.forEach((bar, i) => {
              setTimeout(() => bar.classList.add("animated"), i * 80 + 400);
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
      id="skills"
      ref={sectionRef}
      style={{
        padding: "120px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >


      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: "16px" }}>
          <span className="section-label">✦ Skills</span>
        </div>
        <h2
          className="reveal"
          style={{
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: "800",
            lineHeight: "1.1",
            letterSpacing: "-0.03em",
            marginBottom: "64px",
          }}
        >
          Craft & <span className="gradient-text">expertise</span>
        </h2>

        {/* Skill cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "24px",
            marginBottom: "64px",
          }}
          className="skills-grid"
        >
          {skillGroups.map((group, gi) => (
            <div
              key={group.category}
              className="glass reveal"
              style={{
                padding: "32px",
                transitionDelay: `${gi * 0.1}s`,
              }}
            >
              {/* Group header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "28px",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: `${group.color}22`,
                    border: `1px solid ${group.color}44`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                    flexShrink: 0,
                  }}
                >
                  {group.icon}
                </span>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                    color: "#f8fafc",
                  }}
                >
                  {group.category}
                </h3>
              </div>

              {/* Skill bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "6px",
                      }}
                    >
                      <span style={{ fontSize: "14px", color: "#94a3b8", fontWeight: "500" }}>
                        {skill.name}
                      </span>
                      <span
                        style={{
                          fontSize: "13px",
                          color: group.color,
                          fontWeight: "700",
                        }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="skill-bar-track">
                      <div
                        className="skill-bar-fill"
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${group.color}, ${group.color}aa)`,
                          // Override default gradient for this skill
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>


      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
