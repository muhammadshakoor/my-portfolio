"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Clock,
  Code2,
  Server,
  Radio,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/lib/site";

/* ─── Data ─────────────────────────────────────────────────────────── */
const stats = [
  { n: siteConfig.stats.years, label: "Years Exp.", color: "#5B3CF5" },
  { n: siteConfig.stats.projects, label: "Projects", color: "#00A882" },
  { n: "15+", label: "Technologies", color: "#e84a2a" },
  // Matches the "Within 24 hours" response promise in the Contact section.
  { n: "24h", label: "Reply Time", color: "#c026d3" },
];

const chips = [
  { label: "React", variant: "purple" },
  { label: "Next.js", variant: "purple" },
  { label: "TypeScript", variant: "purple" },
  { label: "Node.js", variant: "teal" },
  { label: "Power Apps", variant: "teal" },
  { label: "Power Automate", variant: "teal" },
  { label: "PostgreSQL", variant: "neutral" },
  { label: "MongoDB", variant: "neutral" },
] as const;

const highlights = [
  { key: "Open Source", val: "GitHub Contributor" },
  { key: "Focus", val: "Clean Code & Perf" },
  { key: "Domain", val: "Web + Enterprise" },
  { key: "Mode", val: "Remote & On-site" },
];

const services = [
  {
    icon: Code2,
    title: "Frontend",
    desc: "React · Next.js · TypeScript · Tailwind",
    color: "#5B3CF5",
    bg: "rgba(91,60,245,0.08)",
  },
  {
    icon: Server,
    title: "Backend",
    desc: "Node.js · Express · REST · SQL Server",
    color: "#00A882",
    bg: "rgba(0,168,130,0.08)",
  },
  {
    icon: Radio,
    title: "Power Platform",
    desc: "Power Apps · Automate · BI · Copilot Studio",
    color: "#e84a2a",
    bg: "rgba(232,74,42,0.07)",
  },
  {
    icon: Zap,
    title: "Full Delivery",
    desc: "Architecture → API → UI → Deployment",
    color: "#c026d3",
    bg: "rgba(192,38,211,0.07)",
  },
];

/* ─── Chip variant styles ──────────────────────────────────────────── */
const chipStyles = {
  purple: {
    background: "rgba(91,60,245,0.08)",
    color: "#5B3CF5",
    border: "1px solid rgba(91,60,245,0.18)",
  },
  teal: {
    background: "rgba(0,168,130,0.08)",
    color: "#00A882",
    border: "1px solid rgba(0,168,130,0.18)",
  },
  neutral: {
    background: "var(--chip-n-bg)",
    color: "var(--chip-n-color)",
    border: "1px solid var(--chip-n-border)",
  },
};

/* ─── Count-up number ──────────────────────────────────────────────── */
/* Counts "15+" up from 0+ once `start` turns true. The final value is what
   the server renders, so without JS (or with reduced motion) the real number
   shows; the cards are still invisible when the count resets to 0. */
function CountUp({ value, start }: { value: string; start: boolean }) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = /^(\d+)(.*)$/.exec(value);
    if (!start || reduceMotion || !match) return;
    const target = Number(match[1]);
    const suffix = match[2];
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(`${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [start, reduceMotion, value]);

  return <>{display}</>;
}

/* ─── Component ─────────────────────────────────────────────────────── */
export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { delay, duration: 0.55 },
  });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "var(--section-pad-top) 0 var(--section-pad-bottom)",
        background: "var(--bg-section)",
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

      <div
        className="about-container site-container"
      >
        {/* ── Section header ── */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: "clamp(32px, 4vw, 56px)" }}>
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
            Who I Am
          </p>

          <h2
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontWeight: 800,
              fontSize: 42,
              color: "var(--text-1)",
              letterSpacing: "-1.5px",
              lineHeight: 1.05,
            }}
          >
            About <span style={{ color: "var(--brand-text)" }}>Me</span>
          </h2>

          <p
            style={{
              marginTop: 8,
              fontSize: 15,
              color: "var(--text-2)",
              fontWeight: 300,
            }}
          >
            Passionate developer building impactful web & automation solutions
          </p>
        </motion.div>

        {/* ── Main grid ── */}
        <div
          className="about-main-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "300px 1fr",
            gap: 28,
            alignItems: "stretch",
            marginBottom: 28,
          }}
        >
          {/* LEFT */}
          <motion.div
            {...fadeUp(0.1)}
            className="about-left-column"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              height: "100%",
              minHeight: 0,
            }}
          >
            {/* Profile card */}
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: 20,
                padding: "40px 28px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 22,
                  overflow: "hidden",
                  position: "relative",
                  border: "2px solid rgba(91,60,245,0.25)",
                  boxShadow: "0 8px 24px rgba(91,60,245,0.15)",
                  marginBottom: 20,
                  flexShrink: 0,
                }}
              >
                <Image
                  src="/profile.jpg"
                  alt=""
                  fill
                  sizes="96px"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
              </div>

              <p
                style={{
                  fontFamily: "var(--font-display), sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  color: "var(--text-1)",
                  letterSpacing: "-0.3px",
                  marginBottom: 4,
                }}
              >
                Muhammad Shakoor
              </p>

              <p
                style={{
                  fontSize: 13,
                  color: "var(--brand-text)",
                  fontWeight: 500,
                  marginBottom: 16,
                }}
              >
                Full Stack Developer
              </p>

              {/* Divider */}
              <div
                style={{
                  width: "100%",
                  height: 1,
                  background: "var(--border)",
                  marginBottom: 16,
                }}
              />

              {/* Meta rows */}
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {[
                  {
                    icon: <MapPin size={13} />,
                    text: "Islamabad, Pakistan",
                  },
                  {
                    icon: <Briefcase size={13} />,
                    text: "Blutech Consulting",
                  },
                  {
                    icon: <Clock size={13} />,
                    text: `${siteConfig.stats.years} Years Experience`,
                  },
                ].map(({ icon, text }) => (
                  <div
                    key={text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontSize: 13,
                      color: "var(--text-b)",
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 7,
                        background: "var(--bg-meta)",
                        border: "1px solid var(--border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: "var(--text-2)",
                      }}
                    >
                      {icon}
                    </span>
                    {text}
                  </div>
                ))}
              </div>

              {/* Available badge */}
              <div
                style={{
                  width: "100%",
                  marginTop: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 7,
                  padding: "9px 0",
                  borderRadius: 10,
                  background: "rgba(22,163,74,0.08)",
                  border: "1px solid rgba(22,163,74,0.18)",
                  fontSize: 12,
                  fontWeight: 500,
                  color: "#16a34a",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "#16a34a",
                    animation: "pulse 2s infinite",
                    display: "inline-block",
                  }}
                />
                Available for opportunities
              </div>
            </div>

            {/* Stats 2×2 - fills remaining height */}
            <div
              className="about-stats-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gridTemplateRows: "1fr 1fr",
                gap: 10,
                flex: 1,
                minHeight: 0,
              }}
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.45 }}
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: 14,
                    padding: "10px 10px",
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-display), sans-serif",
                      fontWeight: 800,
                      fontSize: 22,
                      letterSpacing: "-0.5px",
                      lineHeight: 1,
                      marginBottom: 3,
                      color: s.color,
                    }}
                  >
                    <CountUp value={s.n} start={inView} />
                  </p>

                  <p
                    style={{
                      fontSize: 11,
                      fontWeight: 500,
                      color: "var(--text-2)",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                    }}
                  >
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          {/* /LEFT */}

          {/* RIGHT */}
          <motion.div
            {...fadeUp(0.2)}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              padding: "36px 36px",
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {/* Bio */}
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-display), sans-serif",
                  fontWeight: 700,
                  fontSize: 22,
                  color: "var(--text-1)",
                  letterSpacing: "-0.5px",
                  lineHeight: 1.3,
                  marginBottom: 16,
                }}
              >
                Associate Full Stack Developer &
                <br />
                <span style={{ color: "var(--brand-text)" }}>
                  Automation Engineer
                </span>
              </h3>

              {[
                <>
                  Currently at{" "}
                  <strong style={{ color: "var(--text-1)", fontWeight: 500 }}>
                    Blutech Consulting
                  </strong>
                  , I contribute to enterprise products including the{" "}
                  <strong style={{ color: "var(--text-1)", fontWeight: 500 }}>
                    STC Bahrain P&L Forecasting Tool
                  </strong>{" "}
                  — a finance dashboard for Saudi Telecom Company managing
                  monthly forecasts across Consumer, Business, Wholesale, and
                  stc Pay segments — and the frontend of{" "}
                  <strong style={{ color: "var(--text-1)", fontWeight: 500 }}>
                    Entellica AI
                  </strong>
                  , an enterprise AI-agent orchestration platform.
                </>,
                <>
                  I ship end-to-end web applications — from database schema to
                  polished, responsive UIs — using{" "}
                  <strong style={{ color: "var(--text-1)", fontWeight: 500 }}>
                    React, TypeScript, Node.js, PostgreSQL
                  </strong>
                  , and the Microsoft Power Platform. I care about clean code,
                  performance, and real business impact.
                </>,
                <>
                  Outside work I explore advanced automation patterns, system
                  design, and cloud integrations.
                </>,
              ].map((para, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: 14.5,
                    lineHeight: 1.78,
                    color: "var(--text-2)",
                    fontWeight: 300,
                    marginTop: i > 0 ? 12 : 0,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Rule */}
            <div style={{ height: 1, background: "var(--border)" }} />

            {/* Core Stack chips */}
            <div>
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--text-3)",
                  marginBottom: 12,
                }}
              >
                Core Stack
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 7,
                }}
              >
                {chips.map((c) => (
                  <span
                    key={c.label}
                    style={{
                      fontSize: 12,
                      fontWeight: 500,
                      padding: "5px 12px",
                      borderRadius: 20,
                      letterSpacing: "0.02em",
                      ...chipStyles[c.variant],
                    }}
                  >
                    {c.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights 2×2 */}
            <div
              className="about-highlights-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              {highlights.map((h) => (
                <div
                  key={h.key}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 12,
                    background: "var(--bg-meta)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <p
                    style={{
                      fontSize: 10,
                      fontWeight: 500,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "var(--text-3)",
                      marginBottom: 5,
                    }}
                  >
                    {h.key}
                  </p>

                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "var(--text-1)",
                    }}
                  >
                    {h.val}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
          {/* /RIGHT */}
        </div>
        {/* /main grid */}

        {/* ── Services row ── */}
        <div
          className="about-services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 14,
          }}
        >
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 + i * 0.08, duration: 0.5 }}
              className="spotlight"
              whileHover={{
                y: -4,
                boxShadow: "0 8px 24px rgba(13,13,13,0.08)",
              }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "22px 20px",
                cursor: "default",
                transition: "border-color 0.18s",
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: s.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 14,
                }}
              >
                <s.icon size={18} color={s.color} />
              </div>

              <p
                style={{
                  fontFamily: "var(--font-display), sans-serif",
                  fontWeight: 600,
                  fontSize: 13,
                  color: "var(--text-1)",
                  marginBottom: 6,
                  letterSpacing: "-0.1px",
                }}
              >
                {s.title}
              </p>

              <p
                style={{
                  fontSize: 11.5,
                  color: "var(--text-2)",
                  lineHeight: 1.6,
                  fontWeight: 300,
                }}
              >
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Local CSS */}
      <style>{`
        @media (max-width: 900px) {
          .about-main-grid {
            grid-template-columns: 1fr !important;
            align-items: start !important;
          }

          .about-left-column {
            height: auto !important;
          }

          .about-stats-grid {
            flex: initial !important;
          }

          .about-services-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        /* Stats sit in one row of four on phones (2x2 cards were ~200px of
           mostly padding), and the short highlight / service cards stay two-up. */
        @media (max-width: 520px) {
          .about-stats-grid {
            grid-template-columns: repeat(4, 1fr) !important;
            grid-template-rows: auto !important;
            gap: 8px !important;
          }

          .about-stats-grid > div {
            padding: 12px 4px !important;
          }

          .about-stats-grid p:last-child {
            font-size: 9px !important;
            letter-spacing: 0.02em !important;
          }
        }
      `}</style>
    </section>
  );
}