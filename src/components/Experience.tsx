"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, ArrowUpRight } from "lucide-react";

const items = [
  {
    type: "work",
    role: "Associate Full Stack Developer & Automation Engineer",
    company: "Blutech Consulting",
    url: "https://blutechconsulting.com/",
    location: "Islamabad, Pakistan",
    period: "Sep 2025 — Present",
    current: true,
    desc: "Delivering the STC Bahrain P&L Forecasting Dashboard for Saudi Telecom: React + Redux + TypeScript on the front, Node.js + SQL Server behind it, with LDAP/Active Directory auth and RBAC for 500+ production users across Consumer, Business, Wholesale, and stc Pay. Contributing to the frontend of Entellica AI (entellica.online), an enterprise AI-agent orchestration platform. Building Power Apps, Power Automate flows, Copilot Studio agents, and Power BI dashboards on Dataverse.",
    tags: [
      "React",
      "TypeScript",
      "Redux",
      "Node.js",
      "SQL Server",
      "LDAP",
      "Power Platform",
      "Copilot Studio",
    ],
    accent: "#5B3CF5",
    bg: "rgba(91,60,245,0.08)",
    border: "rgba(91,60,245,0.18)",
  },
  {
    type: "work",
    role: "Full Stack Developer Intern",
    company: "Blutech Consulting",
    url: "https://blutechconsulting.com/",
    location: "Islamabad, Pakistan",
    period: "May 2025 — Aug 2025",
    current: false,
    desc: "Developed responsive full-stack applications with React, Node.js, Express, and MongoDB; optimised queries and delivered new features under senior developer guidance.",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    accent: "#00A882",
    bg: "rgba(0,168,130,0.08)",
    border: "rgba(0,168,130,0.18)",
  },
  {
    type: "work",
    role: "Artificial Intelligence Intern",
    company: "Trumeridian Pvt Ltd",
    url: "#",
    location: "Pakistan",
    period: "Feb 2021 — Mar 2021",
    current: false,
    desc: "Built and trained machine learning models with TensorFlow, and ran statistical analysis to support AI project decisions.",
    tags: ["Python", "TensorFlow", "Machine Learning"],
    accent: "#e84a2a",
    bg: "rgba(232,74,42,0.07)",
    border: "rgba(232,74,42,0.18)",
  },
  {
    type: "work",
    role: "Data Science Intern",
    company: "Al Mahdi Fast Technologies · Techveria · Fast Biz Solution",
    url: "#",
    location: "Pakistan",
    period: "Jun 2019 — Apr 2020",
    current: false,
    desc: "Built data visualisations with Matplotlib, Seaborn, and Plotly; used Pandas and NumPy for data manipulation, and presented ML insights with cost-benefit analysis to non-technical stakeholders.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Plotly"],
    accent: "#0369a1",
    bg: "rgba(3,105,161,0.07)",
    border: "rgba(3,105,161,0.18)",
  },
  {
    type: "edu",
    role: "BS Computer Science — CGPA 3.74 / 4.0",
    company: "Allama Iqbal Open University",
    url: "#",
    location: "Islamabad, Pakistan",
    period: "2016 — 2020",
    current: false,
    desc: "Core focus on algorithms, data structures, software engineering, databases, operating systems, and networking.",
    tags: ["Algorithms", "OOP", "Databases", "Networking", "Software Engineering"],
    accent: "#c026d3",
    bg: "rgba(192,38,211,0.07)",
    border: "rgba(192,38,211,0.18)",
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // The timeline fills with colour as the visitor scrolls through it.
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const timelineFill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { delay, duration: 0.55 },
  });

  return (
    <section
      id="experience"
      ref={ref}
      style={{
        padding: "var(--section-pad-top) 0 var(--section-pad-bottom)",
        background: "transparent",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top rule */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, var(--divider), transparent)",
        }}
      />

      {/* Soft background accents */}
      <div
        style={{
          position: "absolute",
          width: 360,
          height: 360,
          borderRadius: "50%",
          background: "rgba(91,60,245,0.06)",
          filter: "blur(75px)",
          top: 80,
          right: -140,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "rgba(0,168,130,0.055)",
          filter: "blur(75px)",
          bottom: 60,
          left: -130,
          pointerEvents: "none",
        }}
      />

      <div
        className="experience-container site-container"
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: "clamp(30px, 4vw, 54px)" }}>
          <p
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--brand-text)",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                width: 20,
                height: 2,
                background: "#5B3CF5",
                borderRadius: 1,
                display: "inline-block",
              }}
            />
            Career Path
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5vw, 3.2rem)",
              color: "var(--text-1)",
              letterSpacing: "-1.5px",
              lineHeight: 1.05,
              marginBottom: 10,
            }}
          >
            Experience &{" "}
            <span style={{ color: "var(--brand-text)" }}>Education</span>
          </h2>

          <p
            style={{
              maxWidth: 520,
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--text-2)",
              fontWeight: 300,
            }}
          >
            My professional journey so far — from data science and AI
            internships to full-stack delivery and enterprise automation.
          </p>
        </motion.div>

        {/* Timeline */}
        <div
          ref={timelineRef}
          className="timeline-wrapper"
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* Vertical timeline line */}
          <div
            className="timeline-line"
            style={{
              position: "absolute",
              top: 16,
              bottom: 16,
              left: 22,
              width: 1,
              background: "var(--timeline-line)",
            }}
          />
          {/* Coloured fill drawn over the grey line as the section scrolls by */}
          <motion.div
            aria-hidden
            className="timeline-fill"
            style={{
              position: "absolute",
              top: 16,
              bottom: 16,
              left: 21,
              width: 3,
              borderRadius: 3,
              background: "linear-gradient(180deg, #5B3CF5, #00C8FF 55%, #00A882)",
              boxShadow: "0 0 14px rgba(91,60,245,0.45)",
              transformOrigin: "top",
              scaleY: reduceMotion ? 1 : timelineFill,
            }}
          />

          {items.map((it, i) => (
            <motion.div
              key={i}
              {...fadeUp(0.1 + i * 0.1)}
              className="timeline-item"
              style={{
                position: "relative",
                display: "grid",
                gridTemplateColumns: "64px 1fr",
                gap: 18,
              }}
            >
              {/* Icon column */}
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                  paddingTop: 18,
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--bg-card)",
                    border: `1px solid ${it.border}`,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                    color: it.accent,
                  }}
                >
                  {it.type === "edu" ? (
                    <GraduationCap size={18} />
                  ) : (
                    <Briefcase size={18} />
                  )}
                </div>
              </div>

              {/* Card */}
              <motion.div
                className="spotlight"
                whileHover={{
                  y: -4,
                  boxShadow: "0 14px 36px rgba(13,13,13,0.075)",
                }}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: 20,
                  padding: "26px 28px",
                  boxShadow: "0 8px 28px rgba(13,13,13,0.035)",
                }}
              >
                {/* Top meta */}
                <div
                  className="experience-card-top"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 18,
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 7,
                          padding: "5px 12px",
                          borderRadius: 999,
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: it.accent,
                          background: it.bg,
                          border: `1px solid ${it.border}`,
                        }}
                      >
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: it.accent,
                          }}
                        />
                        {it.type === "edu" ? "Education" : "Work"}
                      </span>

                      {it.current && (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "5px 11px",
                            borderRadius: 999,
                            fontSize: 10,
                            fontWeight: 600,
                            background: "rgba(22,163,74,0.08)",
                            color: "#16a34a",
                            border: "1px solid rgba(22,163,74,0.18)",
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: "#16a34a",
                              animation: "pulse 2s infinite",
                            }}
                          />
                          Current
                        </span>
                      )}
                    </div>

                    <h3
                      style={{
                        fontFamily: "var(--font-display), sans-serif",
                        fontSize: 20,
                        fontWeight: 700,
                        color: "var(--text-1)",
                        letterSpacing: "-0.4px",
                        lineHeight: 1.28,
                        marginBottom: 5,
                      }}
                    >
                      {it.role}
                    </h3>

                    {it.url !== "#" ? (
                      <a
                        href={it.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: 13,
                          color: it.accent,
                          fontWeight: 500,
                          textDecoration: "none",
                          transition: "opacity 0.2s",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.75"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
                      >
                        {it.company}
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <p style={{ fontSize: 13, color: it.accent, fontWeight: 500 }}>
                        {it.company}
                      </p>
                    )}
                  </div>

                  <div
                    className="experience-period"
                    style={{
                      textAlign: "right",
                      flexShrink: 0,
                    }}
                  >
                    <p
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "var(--text-1)",
                        marginBottom: 4,
                      }}
                    >
                      {it.period}
                    </p>
                    <p
                      style={{
                        fontSize: 12,
                        color: "var(--text-2)",
                      }}
                    >
                      {it.location}
                    </p>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: 14,
                    color: "var(--text-2)",
                    lineHeight: 1.75,
                    fontWeight: 300,
                    marginBottom: 18,
                  }}
                >
                  {it.desc}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 7,
                  }}
                >
                  {it.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "5px 11px",
                        borderRadius: "999px",
                        fontSize: 11,
                        fontWeight: 500,
                        background: it.bg,
                        color: it.accent,
                        border: `1px solid ${it.border}`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Resume CTA */}
        <motion.div
          {...fadeUp(0.55)}
          style={{
            textAlign: "center",
            marginTop: 44,
          }}
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "12px 22px",
              borderRadius: 14,
              fontSize: 14,
              fontWeight: 600,
              color: "#fff",
              background: "#5B3CF5",
              border: "1px solid #5B3CF5",
              textDecoration: "none",
              boxShadow: "0 10px 24px rgba(91,60,245,0.22)",
            }}
          >
            View Full Résumé
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>

      {/* Bottom rule */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          background:
            "linear-gradient(90deg, transparent, var(--divider), transparent)",
        }}
      />

      <style>{`
        @media (max-width: 768px) {
          .timeline-item {
            grid-template-columns: 48px 1fr !important;
            gap: 12px !important;
          }

          .timeline-line {
            left: 23px !important;
          }

          .timeline-fill {
            left: 22px !important;
          }

          .experience-card-top {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }

          .experience-period {
            text-align: left !important;
          }
        }

        @media (max-width: 480px) {
          .timeline-item {
            grid-template-columns: 1fr !important;
          }

          .timeline-line,
          .timeline-fill {
            display: none !important;
          }

          .timeline-item > div:first-child {
            justify-content: flex-start !important;
            padding-top: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}