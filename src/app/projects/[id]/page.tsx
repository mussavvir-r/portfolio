"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getProjectById } from "@/lib/projectsData";
import AnimatedAvatar from "@/components/AnimatedAvatar";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params?.id === "string" ? params.id : "";
  const project = getProjectById(id);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    window.scrollTo({ top: 0 });
  }, []);

  if (!mounted) return null;

  if (!project) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#050510",
          color: "#f8fafc",
          gap: "24px",
        }}
      >
        <h1 style={{ fontSize: "48px", fontWeight: "800" }}>404</h1>
        <p style={{ color: "#64748b" }}>Project not found.</p>
        <button
          onClick={() => router.push("/#projects")}
          style={{
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            padding: "12px 28px",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          ← Back to Portfolio
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050510",
        color: "#f8fafc",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* ── Fixed top nav ── */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "16px 32px",
          background: "rgba(5,5,16,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Back button */}
        <button
          onClick={() => router.push("/#projects")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "10px",
            padding: "8px 18px",
            color: "#94a3b8",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            fontFamily: "'Outfit', sans-serif",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(124,58,237,0.15)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(124,58,237,0.35)";
            (e.currentTarget as HTMLButtonElement).style.color = "#a78bfa";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)";
            (e.currentTarget as HTMLButtonElement).style.color = "#94a3b8";
          }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Back to Projects
        </button>

        {/* Logo */}
        <a
          href="/"
          style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}
        >
          <AnimatedAvatar size={34} />
          <span style={{ fontSize: "16px", fontWeight: "700", color: "#f8fafc" }}>
            Mussavvir{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #c084fc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Ratul
            </span>
          </span>
        </a>
      </header>

      {/* ── Hero banner ── */}
      <div
        style={{
          position: "relative",
          height: "420px",
          overflow: "hidden",
          marginTop: "69px",
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(5,5,16,0.3) 0%, rgba(5,5,16,0.7) 60%, rgba(5,5,16,1) 100%)",
          }}
        />
        {/* Category pill */}
        <div
          style={{
            position: "absolute",
            top: "28px",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <span
            style={{
              background: "rgba(124,58,237,0.15)",
              border: "1px solid rgba(124,58,237,0.35)",
              color: "#c4b5fd",
              padding: "6px 18px",
              borderRadius: "100px",
              fontSize: "13px",
              fontWeight: "600",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* ── Main content ── */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "0 24px 120px",
        }}
      >
        {/* Title block */}
        <div style={{ marginTop: "-64px", position: "relative", zIndex: 2, marginBottom: "48px" }}>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: "900",
              letterSpacing: "-0.03em",
              lineHeight: "1.1",
              marginBottom: "12px",
            }}
          >
            {project.title}
          </h1>
          <p
            style={{
              fontSize: "20px",
              color: "#a78bfa",
              fontWeight: "500",
              marginBottom: "28px",
            }}
          >
            {project.tagline}
          </p>

          {/* Meta row */}
          <div
            style={{
              display: "flex",
              gap: "32px",
              flexWrap: "wrap",
              padding: "20px 28px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px",
            }}
          >
            {[
              { label: "Role", value: project.role },
              { label: "Year", value: project.year },
              { label: "Duration", value: project.duration },
              { label: "Category", value: project.category },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontSize: "11px", color: "#475569", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>
                  {label}
                </div>
                <div style={{ fontSize: "15px", fontWeight: "600", color: "#f8fafc" }}>{value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "48px" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: "rgba(124,58,237,0.1)",
                border: "1px solid rgba(124,58,237,0.2)",
                color: "#c4b5fd",
                padding: "5px 14px",
                borderRadius: "100px",
                fontSize: "13px",
                fontWeight: "500",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Case study sections */}
        {[
          { title: "Overview", content: project.description, icon: "📌" },
          { title: "The Challenge", content: project.challenge, icon: "⚡" },
          { title: "The Solution", content: project.solution, icon: "💡" },
          { title: "The Outcome", content: project.outcome, icon: "🎯" },
        ].map((section, i) => (
          <div key={section.title} style={{ marginBottom: "40px" }}>
            <h2
              style={{
                fontSize: "22px",
                fontWeight: "800",
                color: "#f8fafc",
                marginBottom: "14px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span
                style={{
                  width: "32px",
                  height: "32px",
                  background: "rgba(124,58,237,0.15)",
                  border: "1px solid rgba(124,58,237,0.25)",
                  borderRadius: "8px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                }}
              >
                {section.icon}
              </span>
              {section.title}
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#94a3b8",
                lineHeight: "1.85",
                borderLeft: "3px solid rgba(124,58,237,0.35)",
                paddingLeft: "20px",
              }}
            >
              {section.content}
            </p>

            {/* Insert screenshot after "The Solution" */}
            {i === 2 && (
              <div style={{ marginTop: "32px" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: project.images.length > 1 ? "1fr 1fr" : "1fr",
                    gap: "24px",
                  }}
                  className="project-detail-grid"
                >
                  {project.images.map((img, idx) => (
                    <div
                      key={idx}
                      style={{
                        borderRadius: "16px",
                        overflow: "hidden",
                        border: "1px solid rgba(255,255,255,0.07)",
                        background: project.gradient,
                        aspectRatio: "16/9",
                      }}
                    >
                      <img
                        src={img}
                        alt={`${project.title} view ${idx + 1}`}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "top",
                          display: "block",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.4), transparent)",
            margin: "48px 0",
          }}
        />

        {/* CTA bottom */}
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#64748b", fontSize: "16px", marginBottom: "24px" }}>
            Interested in working together?
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="/#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                color: "white",
                textDecoration: "none",
                borderRadius: "12px",
                padding: "14px 32px",
                fontWeight: "700",
                fontSize: "15px",
                boxShadow: "0 8px 24px rgba(124,58,237,0.4)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 12px 32px rgba(124,58,237,0.6)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 24px rgba(124,58,237,0.4)";
              }}
            >
              Let&apos;s Work Together
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <button
              onClick={() => router.push("/#projects")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "transparent",
                color: "#94a3b8",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                padding: "14px 32px",
                fontWeight: "600",
                fontSize: "15px",
                cursor: "pointer",
                fontFamily: "'Outfit', sans-serif",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "rgba(124,58,237,0.4)";
                el.style.color = "#a78bfa";
                el.style.background = "rgba(124,58,237,0.08)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "rgba(255,255,255,0.1)";
                el.style.color = "#94a3b8";
                el.style.background = "transparent";
              }}
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              View All Projects
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .project-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
