"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/projectsData";


const categories = ["All", "Web", "Mobile", "Branding"];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll(".reveal");
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{
        padding: "120px 24px",
        position: "relative",
        overflow: "hidden",
        background: "rgba(10, 10, 26, 0.5)",
      }}
    >


      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div className="reveal" style={{ marginBottom: "16px" }}>
          <span className="section-label">✦ Featured Work</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "48px",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <h2
            className="reveal"
            style={{
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: "800",
              lineHeight: "1.1",
              letterSpacing: "-0.03em",
            }}
          >
            Projects that{" "}
            <span className="gradient-text">made an impact</span>
          </h2>

          {/* Filter tabs */}
          <div
            className="reveal"
            style={{
              display: "flex",
              gap: "8px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              padding: "4px",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  background:
                    activeCategory === cat
                      ? "linear-gradient(135deg, #7c3aed, #a855f7)"
                      : "transparent",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 16px",
                  color: activeCategory === cat ? "white" : "#64748b",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "'Outfit', sans-serif",
                  boxShadow:
                    activeCategory === cat
                      ? "0 4px 12px rgba(124,58,237,0.3)"
                      : "none",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "24px",
          }}
        >
          {filtered.map((project, i) => (
            <div
              key={project.id}
              className="project-card reveal"
              style={{ transitionDelay: `${i * 0.07}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Screenshot image */}
              <Link
                href={`/projects/${project.id}`}
                style={{
                  position: "relative",
                  height: "210px",
                  overflow: "hidden",
                  background: project.gradient,
                  display: "block",
                  cursor: "pointer",
                }}
              >
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                    display: "block",
                    transform: hoveredId === project.id ? "scale(1.06)" : "scale(1)",
                    transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
                  }}
                />
                {/* Dim overlay on hover */}
                <div style={{ position: "absolute", inset: 0, background: hoveredId === project.id ? "rgba(0,0,0,0.28)" : "rgba(0,0,0,0.08)", transition: "background 0.4s ease" }} />
                {/* Bottom gradient */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60px", background: "linear-gradient(to bottom, transparent, rgba(5,5,16,0.75))" }} />
                {/* Category badge */}
                <span
                  style={{
                    position: "absolute",
                    top: "14px",
                    right: "14px",
                    background: "rgba(5,5,16,0.7)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "8px",
                    padding: "4px 12px",
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "#f8fafc",
                    zIndex: 1,
                  }}
                >
                  {project.category}
                </span>
                {/* Hover pill */}
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: hoveredId === project.id ? 1 : 0, transition: "opacity 0.3s ease", zIndex: 2 }}>
                  <div style={{ margin: "auto", background: "rgba(124,58,237,0.88)", backdropFilter: "blur(8px)", border: "1px solid rgba(167,139,250,0.4)", borderRadius: "50px", padding: "10px 22px", display: "flex", alignItems: "center", gap: "8px", color: "white", fontSize: "13px", fontWeight: "600" }}>
                    <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                    View Project
                  </div>
                </div>
              </Link>

              {/* Content */}
              <div style={{ padding: "24px" }}>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "#f8fafc",
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#64748b",
                    lineHeight: "1.7",
                    marginBottom: "18px",
                  }}
                >
                  {project.description}
                </p>

                {/* Tags */}
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}
                >
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA — real clickable link */}
                <Link
                  href={`/projects/${project.id}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#a78bfa",
                    fontSize: "14px",
                    fontWeight: "600",
                    textDecoration: "none",
                    transition: "gap 0.2s ease, color 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.gap = "10px";
                    el.style.color = "#c4b5fd";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.gap = "6px";
                    el.style.color = "#a78bfa";
                  }}
                >
                  View Case Study
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
