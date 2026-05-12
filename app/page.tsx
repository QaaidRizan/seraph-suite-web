import type { ReactNode } from "react";
import CurrentYear from "./components/CurrentYear";

/* ────────────────────────────────────────────────────────────
   Inline icon set — kept tiny + consistent stroke weight
   ──────────────────────────────────────────────────────────── */
type IconProps = { className?: string };

const iconStroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const PackageIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <path d="M3.27 6.96 12 12.01l8.73-5.05" />
    <path d="M12 22.08V12" />
  </svg>
);

const TrendIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <path d="M3 17l6-6 4 4 7-7" />
    <path d="M14 8h6v6" />
  </svg>
);

const WalletIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v3" />
    <path d="M3 7v11a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3" />
    <path d="M21 11h-5a2 2 0 0 0 0 4h5" />
    <circle cx="16.5" cy="13" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

const CartIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <circle cx="9" cy="20" r="1.4" />
    <circle cx="18" cy="20" r="1.4" />
    <path d="M2.5 3h2.2l2.7 12.3a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.5L21.5 7H6" />
  </svg>
);

const BriefcaseIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M3 13h18" />
  </svg>
);

const FactoryIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <path d="M3 21V10l5 3V10l5 3V8l8 5v8z" />
    <path d="M3 21h18" />
    <path d="M9 17h2M14 17h2" />
  </svg>
);

const FleetIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <path d="M3 7h11v8H3z" />
    <path d="M14 10h3l4 3v2h-7z" />
    <circle cx="7.5" cy="17.5" r="1.5" />
    <circle cx="17.5" cy="17.5" r="1.5" />
    <path d="M6 7V5.5A1.5 1.5 0 0 1 7.5 4h4A1.5 1.5 0 0 1 13 5.5V7" />
  </svg>
);

const QrCodeIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <path d="M4 4h5v5H4z" />
    <path d="M15 4h5v5h-5z" />
    <path d="M4 15h5v5H4z" />
    <path d="M16 15v2" />
    <path d="M20 15v5h-5" />
    <path d="M13 13h2v2h-2z" />
    <path d="M15 17h2" />
    <path d="M17 13h3" />
  </svg>
);

const SparkBrainIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="22" height="22" className={className} {...iconStroke}>
    <path d="M9 4a3 3 0 0 0-3 3v.5A3.5 3.5 0 0 0 4 11a3 3 0 0 0 1.5 2.6A3 3 0 0 0 8 19a3 3 0 0 0 4-1V4.5A2 2 0 0 0 9 4z" />
    <path d="M15 4a3 3 0 0 1 3 3v.5A3.5 3.5 0 0 1 20 11a3 3 0 0 1-1.5 2.6A3 3 0 0 1 16 19a3 3 0 0 1-4-1V4.5A2 2 0 0 1 15 4z" />
  </svg>
);

const ArrowIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" width="16" height="16" className={className} {...iconStroke}>
    <path d="M5 12h14" />
    <path d="m13 5 7 7-7 7" />
  </svg>
);

/* ────────────────────────────────────────────────────────────
   Data — sourced from seraph-suite.md
   ──────────────────────────────────────────────────────────── */
const stats = [
  { value: "99.9%", label: "Uptime Guarantee" },
  { value: "100+", label: "Integrations" },
  { value: "24/7", label: "Expert Support" },
  { value: "100k+", label: "Daily Transactions" },
];

type Module = {
  num: string;
  title: string;
  description: string;
  icon: ReactNode;
  variant?: "featured" | "violet" | "default";
};

const modules: Module[] = [
  {
    num: "01",
    title: "Inventory & Warehousing",
    description:
      "Track stock levels across multiple locations with detailed valuation and real-time movements.",
    icon: <PackageIcon />,
    variant: "featured",
  },
  {
    num: "02",
    title: "Sales & CRM",
    description:
      "Accelerate revenue with streamlined quotation, invoicing, and customer relationship management.",
    icon: <TrendIcon />,
  },
  {
    num: "03",
    title: "Accounting & Finance",
    description:
      "Automate your general ledger, cash flow tracking, and financial reporting.",
    icon: <WalletIcon />,
  },
  {
    num: "04",
    title: "Purchasing",
    description:
      "Handle procurement with supplier management, purchase orders, and receiving workflows.",
    icon: <CartIcon />,
  },
  {
    num: "05",
    title: "Jobs & Projects",
    description:
      "Allocate resources, track time, and manage job profitability with robust project controls.",
    icon: <BriefcaseIcon />,
  },
  {
    num: "06",
    title: "Manufacturing",
    description:
      "Optimize production lines with bill of materials, work orders, and capacity planning.",
    icon: <FactoryIcon />,
  },
  {
    num: "07",
    title: "Reporting & Analytics",
    description:
      "Gain deep insight into your business with AI-augmented dashboards that surface what matters next.",
    icon: <SparkBrainIcon />,
    variant: "violet",
  },
  {
    num: "08",
    title: "Fleet Management",
    description:
      "Track vehicles and drivers in real time using hardware GPS devices or mobile GPS. Manage routes, trips, maintenance, and field assets from one place.",
    icon: <FleetIcon />,
  },
  {
    num: "09",
    title: "Barcode & QR Generation",
    description:
      "Generate and scan barcodes/QR codes for products, deliveries, and equipment. Every scan updates inventory and job records automatically - no manual entry.",
    icon: <QrCodeIcon />,
  },
];

const principles = [
  {
    num: "01",
    title: "Single Source of Truth",
    body: "Say goodbye to data silos and fragmented spreadsheets. Every module connects to the same centralized database, ensuring real-time accuracy across your entire organization.",
  },
  {
    num: "02",
    title: "Role-Based Access Control",
    body: "Granular security down to the specific action and record level. Empower your employees with exactly the tools they need, and nothing they don't.",
  },
  {
    num: "03",
    title: "Infinitely Extensible",
    body: "Connect your existing tools via a rich, documented API. Build custom workflows and automations that trigger seamlessly based on system events.",
  },
];

/* ────────────────────────────────────────────────────────────
   Page
   ──────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <StatsSection />
      <ModulesSection />
      <PrinciplesSection />
      <CtaSection />
      <FooterSection />
    </main>
  );
}

/* ────────────────────────────────────────────────────────────
   Hero
   ──────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      className="section section-void"
      style={{ paddingTop: "8rem", paddingBottom: "8rem" }}
    >
      <div className="dot-grid" />
      <div
        className="glow-orb glow-teal glow-pulse"
        style={{ width: 520, height: 520, top: -160, right: -120 }}
      />
      <div
        className="glow-orb glow-violet"
        style={{ width: 400, height: 400, bottom: -180, left: -120, opacity: 0.6 }}
      />

      <div className="container-x">
        <div className="hero-grid">
          {/* Text column */}
          <div>

            <h1 className="headline-display h-hero animate-in delay-1">
              Run your business with{" "}
              <span className="gradient-text">intelligent</span> precision.
            </h1>

            <p
              className="text-muted animate-in delay-2"
              style={{
                fontSize: "1.1rem",
                lineHeight: 1.7,
                marginTop: "1.5rem",
                maxWidth: "32rem",
              }}
            >
              Seraph Suite is a modular ERP built on the
              powerful, interconnected modules designed to handle complex
              workflows while remaining astonishingly simple to use.
            </p>

            <div
              className="hero-ctas animate-in delay-3"
              style={{ marginTop: "2.25rem" }}
            >
              <a
                href={demoEmailUrl}
                className="btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                Request Demo
                <ArrowIcon />
              </a>
              <a href="#modules" className="btn-secondary">
                Explore Modules
              </a>
            </div>

            <div className="trust-row animate-in delay-4">
              <div className="avatar-stack">
                <span className="avatar" style={{ background: "var(--grad-primary)" }} />
                <span className="avatar" style={{ background: "var(--grad-intel)" }} />
                <span className="avatar" style={{ background: "var(--grad-full)" }} />
                <span className="avatar avatar-count">+</span>
              </div>
              <span className="text-muted" style={{ fontSize: "0.85rem" }}>
                Trusted by teams running{" "}
                <span style={{ color: "var(--c-white)", fontWeight: 600 }}>
                  100k+
                </span>{" "}
                daily transactions
              </span>
            </div>
          </div>

          {/* Hero graphic */}
          <HeroGraphic />
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 4rem;
          align-items: center;
        }
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
        }
        .trust-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-top: 2.25rem;
        }
        .avatar-stack {
          display: inline-flex;
        }
        .avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 2px solid var(--c-void);
          margin-left: -8px;
          display: inline-block;
        }
        .avatar:first-child {
          margin-left: 0;
        }
        .avatar-count {
          background: var(--c-glass-deep);
          color: var(--c-teal);
          font-family: var(--font-mono), monospace;
          font-size: 0.75rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </section>
  );
}

function HeroGraphic() {
  return (
    <div
      className="hero-graphic animate-in delay-3"
      aria-hidden="true"
      style={{ position: "relative", height: 480 }}
    >
      {/* Rotating dashed ring */}
      <svg
        className="rotate-ring"
        viewBox="0 0 400 400"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.55,
          zIndex: 0,
        }}
      >
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="var(--c-teal)"
          strokeWidth="1"
          strokeDasharray="4 8"
          opacity="0.4"
        />
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="var(--c-sky)"
          strokeWidth="1"
          strokeDasharray="2 14"
          opacity="0.3"
        />
      </svg>

      {/* Decorative 3x3 dot grid in corner */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, 6px)",
          gap: 8,
          zIndex: 1,
        }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={i}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background:
                i === 0 ? "var(--c-teal)" : "rgba(0,245,212,0.25)",
              display: "inline-block",
            }}
          />
        ))}
      </div>

      {/* Solid teal corner block */}
      <div
        style={{
          position: "absolute",
          bottom: 18,
          right: 18,
          width: 28,
          height: 28,
          background: "var(--c-teal)",
          borderRadius: 4,
          boxShadow: "var(--shadow-teal)",
          zIndex: 1,
        }}
      />

      {/* Main glass dashboard panel */}
      <div
        className="glass"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(360px, 92%)",
          borderRadius: 18,
          padding: "1.25rem",
          boxShadow: "var(--shadow-dark)",
          zIndex: 2,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "0.85rem",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            <span style={dotStyle("rgba(255,255,255,0.18)")} />
            <span style={dotStyle("rgba(255,255,255,0.12)")} />
            <span style={dotStyle("rgba(0,245,212,0.55)")} />
          </div>
          <span
            className="badge-text"
            style={{ fontSize: "0.6rem", color: "var(--c-muted)" }}
          >
            OPERATIONS · LIVE
          </span>
        </div>

        {/* KPI block */}
        <div style={{ marginTop: "1rem" }}>
          <div
            className="badge-text"
            style={{ fontSize: "0.6rem", color: "var(--c-muted)" }}
          >
            TODAY · REVENUE
          </div>
          <div
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "2.1rem",
              lineHeight: 1,
              marginTop: 6,
              background: "var(--grad-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            $284,302
          </div>
          <div
            style={{
              fontSize: "0.75rem",
              color: "var(--c-muted)",
              marginTop: 4,
            }}
          >
            <span style={{ color: "var(--c-teal)" }}>+12.4%</span> vs last week
          </div>
        </div>

        {/* Bar chart */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 7,
            height: 70,
            marginTop: "1.1rem",
            padding: "0.5rem 0",
          }}
        >
          {[36, 52, 40, 68, 48, 78, 92, 64, 84, 72, 96, 58].map((h, i) => (
            <span
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                background:
                  i >= 9
                    ? "var(--grad-primary)"
                    : "rgba(0,245,212,0.18)",
                borderRadius: 2,
                transformOrigin: "bottom",
              }}
            />
          ))}
        </div>

        {/* Module rows */}
        <div
          style={{
            marginTop: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          {[
            { label: "Inventory sync", value: "1,284 SKUs", tone: "teal" },
            { label: "Open invoices", value: "$48.2k", tone: "default" },
            { label: "Production run", value: "Active · 92%", tone: "violet" },
          ].map((row) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "rgba(255,255,255,0.03)",
                borderRadius: 8,
                padding: "0.5rem 0.7rem",
                fontSize: "0.78rem",
              }}
            >
              <span style={{ color: "var(--c-muted)" }}>{row.label}</span>
              <span
                style={{
                  color:
                    row.tone === "teal"
                      ? "var(--c-teal)"
                      : row.tone === "violet"
                      ? "var(--c-violet)"
                      : "var(--c-white)",
                  fontWeight: 600,
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: "0.72rem",
                }}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating top card */}
      <div
        className="glass float-card"
        style={{
          position: "absolute",
          top: 28,
          right: 4,
          padding: "0.65rem 0.9rem",
          borderRadius: 12,
          fontSize: "0.75rem",
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          gap: 8,
          boxShadow: "var(--shadow-teal)",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "var(--c-teal)",
            boxShadow: "0 0 10px var(--c-teal)",
          }}
        />
        <div>
          <div
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              color: "var(--c-muted)",
              letterSpacing: "0.12em",
            }}
          >
            UPTIME
          </div>
          <div style={{ color: "var(--c-white)", fontWeight: 600 }}>
            99.98%
          </div>
        </div>
      </div>

      {/* Floating bottom card */}
      <div
        className="glass float-card-offset"
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          padding: "0.65rem 0.9rem",
          borderRadius: 12,
          fontSize: "0.75rem",
          zIndex: 3,
          display: "flex",
          alignItems: "center",
          gap: 8,
          boxShadow: "var(--shadow-violet)",
        }}
      >
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: 6,
            background: "var(--grad-intel)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <SparkBrainIcon />
        </span>
        <div>
          <div
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.6rem",
              color: "var(--c-violet)",
              letterSpacing: "0.12em",
            }}
          >
            AI INSIGHT
          </div>
          <div style={{ color: "var(--c-white)", fontWeight: 600 }}>
            Reorder 4 SKUs
          </div>
        </div>
      </div>
    </div>
  );
}

function dotStyle(bg: string) {
  return {
    width: 9,
    height: 9,
    borderRadius: "50%",
    background: bg,
    display: "inline-block",
  } as const;
}

/* ────────────────────────────────────────────────────────────
   Stats
   ──────────────────────────────────────────────────────────── */
function StatsSection() {
  return (
    <section className="section section-void" style={{ paddingTop: "5rem", paddingBottom: "5rem" }}>
      <div className="dot-grid" />
      <div
        className="glow-orb glow-sky"
        style={{ width: 380, height: 380, top: -120, right: -100 }}
      />
      <div className="container-x">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={s.label} className={`stat-cell animate-in delay-${i + 1}`}>
              <div className="stat-number">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        .stat-cell {
          padding: 1.25rem 1.5rem;
          border-left: 1px solid rgba(255,255,255,0.08);
        }
        .stat-cell:first-child {
          border-left: none;
          padding-left: 0;
        }
        .stat-cell:last-child {
          padding-right: 0;
        }
        @media (max-width: 720px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem 0;
          }
          .stat-cell {
            border-left: none;
            padding: 0.5rem 1rem;
          }
          .stat-cell:nth-child(odd) {
            padding-left: 0;
          }
          .stat-cell:nth-child(even) {
            border-left: 1px solid rgba(255,255,255,0.08);
          }
        }
      `}</style>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Modules
   ──────────────────────────────────────────────────────────── */
function ModulesSection() {
  return (
    <section id="modules" className="section section-obsidian">
      <div className="container-x">
        <header style={{ maxWidth: "44rem", marginBottom: "3.5rem" }}>
          <h2 className="headline-display h-section">
            Everything you need to{" "}
            <span className="gradient-text">run</span> your business.
          </h2>
          <p
            className="text-muted"
            style={{ marginTop: "1.25rem", fontSize: "1.05rem", lineHeight: 1.7 }}
          >
            Powerful, interconnected modules designed to handle complex
            workflows while remaining astonishingly simple to use.
          </p>
        </header>

        <div className="modules-grid">
          {modules.map((m) => (
            <ModuleCard key={m.num} module={m} />
          ))}
        </div>
      </div>

      <style>{`
        .modules-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
      `}</style>
    </section>
  );
}

function ModuleCard({ module }: { module: Module }) {
  if (module.variant === "featured") {
    return (
      <div className="card-border-wrap">
        <div className="card-inner-featured">
          <ModuleCardBody module={module} />
        </div>
      </div>
    );
  }

  if (module.variant === "violet") {
    return (
      <div className="card card-violet">
        <ModuleCardBody module={module} violet />
      </div>
    );
  }

  return (
    <div className="card">
      <ModuleCardBody module={module} />
    </div>
  );
}

function ModuleCardBody({
  module,
  violet,
}: {
  module: Module;
  violet?: boolean;
}) {
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div className="icon-box">{module.icon}</div>
        <span
          className="badge-text"
          style={{
            fontSize: "0.65rem",
            color: violet ? "var(--c-violet)" : "var(--c-muted)",
          }}
        >
          {violet ? "AI · " : ""}
          {module.num}
        </span>
      </div>
      <h3
        style={{
          fontFamily: "var(--font-ui), sans-serif",
          fontSize: "1.2rem",
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: "var(--c-white)",
          marginBottom: "0.55rem",
        }}
      >
        {module.title}
      </h3>
      <p
        className="text-muted"
        style={{ fontSize: "0.95rem", lineHeight: 1.65, margin: 0 }}
      >
        {module.description}
      </p>
    </>
  );
}

/* ────────────────────────────────────────────────────────────
   Principles (numbered timeline — "How it works" pattern)
   ──────────────────────────────────────────────────────────── */
function PrinciplesSection() {
  return (
    <section className="section section-graphite">
      <div
        className="glow-orb glow-violet"
        style={{ width: 420, height: 420, top: 80, left: -180, opacity: 0.45 }}
      />
      <div className="container-x">
        <header
          style={{
            maxWidth: "44rem",
            marginBottom: "3.5rem",
            textAlign: "center",
            margin: "0 auto 3.5rem",
          }}
        >
          <h2 className="headline-display h-section">
            Engineered for{" "}
            <span className="gradient-text-intel">clarity</span> at scale.
          </h2>
          <p
            className="text-muted"
            style={{
              marginTop: "1.25rem",
              fontSize: "1.05rem",
              lineHeight: 1.7,
            }}
          >
            Three principles guide every decision from data architecture to
            access control to extensibility.
          </p>
        </header>

        <div className="principles-grid">
          {principles.map((p, idx) => (
            <div
              key={p.num}
              className={`principle-step animate-in delay-${idx + 1}`}
            >
              <div className="principle-num headline-display">
                {p.num}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-ui), sans-serif",
                  fontSize: "1.25rem",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  marginTop: "0.5rem",
                  marginBottom: "0.6rem",
                }}
              >
                {p.title}
              </h3>
              <p
                className="text-muted"
                style={{ fontSize: "0.95rem", lineHeight: 1.7, margin: 0 }}
              >
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .principles-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
          position: relative;
        }
        .principles-grid::before {
          content: "";
          position: absolute;
          top: 28px;
          left: 8%;
          right: 8%;
          border-top: 1px dashed rgba(0,245,212,0.25);
          z-index: 0;
        }
        .principle-step {
          position: relative;
          z-index: 1;
        }
        .principle-num {
          font-size: 3rem;
          line-height: 1;
          background: var(--c-graphite);
          display: inline-block;
          padding-right: 0.75rem;
        }
        @media (max-width: 820px) {
          .principles-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .principles-grid::before {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Final CTA
   ──────────────────────────────────────────────────────────── */
function CtaSection() {
  return (
    <section className="section section-void">
      <div className="dot-grid" />
      <div
        className="glow-orb glow-teal glow-pulse"
        style={{
          width: 600,
          height: 600,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.7,
        }}
      />
      <div className="container-x">
        <div
          style={{
            maxWidth: "42rem",
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 2,
          }}
        >

          <h2 className="headline-display h-section">
            Ready to <span className="gradient-text">centralize</span> your
            operations?
          </h2>
          <p
            className="text-muted"
            style={{
              marginTop: "1.25rem",
              fontSize: "1.05rem",
              lineHeight: 1.7,
            }}
          >
            Connect your data, your team, and your workflows on a platform
            built for the next decade of work.
          </p>

          <form
            className="cta-form"
            action={demoEmailUrl}
            method="post"
            encType="text/plain"
            style={{ marginTop: "2rem" }}
          >
            <input
              type="email"
              name="email"
              placeholder="you@company.com"
              required
              className="input"
              aria-label="Work email"
            />
            <button type="submit" className="btn-primary">
              Request Demo
              <ArrowIcon />
            </button>
          </form>

          <p
            className="text-muted"
            style={{
              fontSize: "0.8rem",
              marginTop: "1rem",
              opacity: 0.7,
            }}
          >
            No credit card required · 24/7 expert onboarding included
          </p>
        </div>
      </div>

      <style>{`
        .cta-form {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 0.6rem;
          max-width: 28rem;
          margin: 2rem auto 0;
        }
        @media (max-width: 520px) {
          .cta-form {
            grid-template-columns: 1fr;
          }
          .cta-form .btn-primary {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Footer
   ──────────────────────────────────────────────────────────── */
function FooterSection() {
  return (
    <footer
      className="section-void"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "3rem 0 2.5rem",
      }}
    >
      <div className="container-x">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              className="headline-display"
              style={{ fontSize: "1.4rem", lineHeight: 1 }}
            >
              <span className="gradient-text">S</span>eraph Suite
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1.5rem",
              fontSize: "0.85rem",
            }}
            className="text-muted"
          >
            <a href="#modules" style={footerLink}>Modules</a>
            <a href="mailto:support@seraphcode.com.au" style={footerLink}>
              Contact
            </a>
            <a href="mailto:support@seraphcode.com.au" style={footerLink}>
              Support
            </a>
          </div>
        </div>

        <div
          className="text-muted"
          style={{
            fontSize: "0.8rem",
            marginTop: "2rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <span>© <CurrentYear /> Seraph Suite. All rights reserved.</span>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            v1.0 · Dark Intelligence
          </span>
        </div>
      </div>
    </footer>
  );
}

const footerLink = {
  transition: "color 0.2s",
} as const;

const demoEmailUrl =
  "https://mail.google.com/mail/?view=cm&fs=1&to=support@seraphcode.com.au&su=Request%20for%20Demo%20-%20Seraph%20Suite&body=Hello%20Seraph%20Suite%20team%2C%0A%0AI%27m%20requesting%20a%20demo.%0A%0AThank%20you.";
