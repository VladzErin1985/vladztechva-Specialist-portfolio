import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, CheckCircle } from "lucide-react";

// ── What I do (right column, top card) ────────────────────────────────────────
const whatIDo = [
  { title: "Identify business processes", sub: "Find where the work slows down" },
  { title: "Eliminate repetitive tasks",  sub: "Take manual steps off your team" },
  { title: "Build AI systems",            sub: "For calls, leads and follow-up" },
  { title: "Run lead operations",         sub: "Sourcing, checking and sending" },
  { title: "Lead the tech",               sub: "From the plan to daily upkeep" },
];

const itOps = [
  "DNS and domain setup",
  "Email authentication (SPF, DKIM, DMARC)",
  "User accounts and access",
  "Hosting and website deployments",
  "Monitoring and troubleshooting",
];

const crmOps = [
  "GoHighLevel workflow building",
  "Round robin lead assignment",
  "Stale and dead deal alerts",
  "Follow-up reminders for stuck leads",
  "Web form routing and fixes",
];

// ── How I build (right column, bottom card) ───────────────────────────────────
const buildSteps = [
  { title: "Map the Process",   sub: "Find where time and leads are lost",   color: "#00f0ff" },
  { title: "Design the System", sub: "Decide what AI handles",               color: "#818cf8" },
  { title: "Build and Connect", sub: "Leads, calls, follow-up and records",  color: "#34d399" },
  { title: "Run and Improve",   sub: "Monitor, fix and keep it working",     color: "#f59e0b" },
];

// ── Bottom nav ────────────────────────────────────────────────────────────────
const bottomNav = ["PROCESS MAPPING", "AI SYSTEMS", "LEAD OPERATIONS", "AI AGENTS", "INTEGRATIONS", "TECH LEAD"];

// ── Floating particles config ─────────────────────────────────────────────────
const PARTICLE_COUNT = 22;

const Hero = () => {
  // Generate stable particle positions (no random per-render)
  const particles = useMemo(() =>
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      x: (i * 4.7 + 3) % 100,
      y: (i * 7.3 + 10) % 100,
      size: (i % 3) + 1.5,
      dur: 3 + (i % 4),
      delay: (i * 0.31) % 2.5,
      opacity: 0.25 + (i % 3) * 0.15,
    })), []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── BACKGROUND: dark base + grid ────────────────────────────────────── */}
      <div className="absolute inset-0 z-0" style={{ background: "hsl(222 47% 4%)" }}>
        {/* Fine grid overlay */}
        <div className="absolute inset-0 opacity-[0.028]" style={{
          backgroundImage: `linear-gradient(hsl(191 100% 42%) 1px,transparent 1px),
                            linear-gradient(90deg,hsl(191 100% 42%) 1px,transparent 1px)`,
          backgroundSize: "56px 56px"
        }} />
      </div>

      {/* ── FLOATING PARTICLES ──────────────────────────────────────────────── */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`, top: `${p.y}%`,
              width: p.size, height: p.size,
              background: "hsl(191 100% 60%)",
              boxShadow: `0 0 ${p.size * 3}px hsl(191 100% 60% / 0.7)`,
              opacity: p.opacity,
            }}
            animate={{ y: [0, -18, 0], opacity: [p.opacity, p.opacity * 1.6, p.opacity] }}
            transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* ── SCAN LINE ───────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.015] z-[2]">
        <motion.div
          animate={{ y: ["0%", "100vh"] }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>

      {/* ── CONTENT ─────────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 pt-24 pb-12">
      <div className="max-w-7xl mx-auto">

        {/* ── HEADLINE: who I am ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center text-center gap-3 mb-10"
        >
          <p className="text-primary/75 text-[11px] tracking-[0.34em] uppercase font-mono drop-shadow-[0_0_8px_hsl(191_100%_42%/0.4)]">
            AI SYSTEMS FOR GROWING BUSINESSES
          </p>
          <h1 className="font-bold tracking-normal" style={{ fontSize: "clamp(1.8rem, 5vw, 3rem)", lineHeight: 1.05 }}>
            <span style={{
              background: "linear-gradient(90deg, #ffffff 0%, #e2f8ff 30%, #00f0ff 65%, #38bdf8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 28px hsl(191 100% 42% / 0.70)) drop-shadow(0 0 60px hsl(191 100% 42% / 0.35)) drop-shadow(2px 4px 0px rgba(0,0,0,0.9))",
            }}>VLADIMIR NAPIGKIT</span>
          </h1>
          <p
            className="text-[13px] font-mono tracking-[0.26em] uppercase"
            style={{ color: "#00f0ff", textShadow: "0 0 18px hsl(191 100% 42% / 0.65), 0 0 40px hsl(191 100% 42% / 0.25)" }}
          >
            AI AUTOMATION ARCHITECT · AI LEAD TECH
          </p>
          <div className="flex items-center gap-2 text-foreground/50 text-xs font-mono">
            <MapPin size={11} style={{ color: "#00f0ff" }} />
            <span>Zamboanga City, Philippines · UTC+8</span>
          </div>
          <p className="max-w-3xl text-sm md:text-base text-foreground/90 leading-relaxed [text-wrap:balance]" style={{ textShadow: "0 1px 8px #000, 0 0 2px #000" }}>
            I identify the processes that slow a business down, remove the repetitive tasks, and build the AI systems
            that handle them. I run lead operations and lead the tech behind it.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-1">
            <motion.a
              href="#projects"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm"
              style={{
                background: "linear-gradient(135deg, hsl(191 100% 42%) 0%, hsl(210 100% 55%) 100%)",
                color: "hsl(222 47% 4%)",
                boxShadow: "0 0 24px hsl(191 100% 42% / 0.4), 0 4px 16px hsl(191 100% 42% / 0.2)",
              }}
            >
              View My Work <ArrowRight size={15} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -3, background: "hsl(191 100% 42% / 0.1)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-foreground font-semibold text-sm transition-colors"
              style={{
                border: "1px solid hsl(191 100% 42% / 0.3)",
                boxShadow: "0 0 12px hsl(191 100% 42% / 0.08), inset 0 0 12px hsl(191 100% 42% / 0.04)",
              }}
            >
              Get In Touch
            </motion.a>
          </div>
        </motion.div>

        {/* ── VIDEO (left) + CARDS (right) ─────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] gap-8 items-stretch mb-10">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-primary/80 text-xs tracking-[0.28em] uppercase font-mono text-center">
              AI RECEPTIONIST + AI LEAD GENERATION
            </p>
            <div className="relative w-full aspect-square lg:aspect-auto lg:flex-1 lg:min-h-[480px]">
            <video
              controls
              playsInline
              preload="none"
              poster="/video/portfolio-portrait-poster.jpg"
              className="absolute inset-0 w-full h-full object-cover rounded-2xl bg-black ring-1 ring-primary/50 shadow-[0_0_30px_hsl(191_100%_42%/0.25)]"
              aria-label="Video: AI receptionist and AI lead generation systems"
            >
              <source src="/video/portfolio-full-vertical.mp4" type="video/mp4" />
            </video>
            </div>
          </motion.div>

          {/* Divider between video and content */}
          <div aria-hidden="true" className="hidden lg:block self-stretch rounded-full bg-gradient-to-b from-primary/40 via-primary to-primary/40" />

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-1 xl:grid-cols-2 content-between gap-x-8 gap-y-6"
            style={{
              textShadow: "0 0 2px #000, 0 2px 10px #000",
            }}
          >
            {/* What I do: open list with an accent rule, no box */}
            <div>
              <p className="text-primary text-xs tracking-[0.3em] uppercase font-mono mb-3">WHAT I DO</p>
              <ul className="space-y-3">
                {whatIDo.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle size={18} style={{ color: "#00f0ff" }} className="shrink-0 mt-0.5" />
                    <span className="min-w-0">
                      <span className="block text-base font-semibold text-foreground tracking-wide leading-snug">{item.title}</span>
                      <span className="block text-foreground/75 text-xs font-mono mt-0.5">{item.sub}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary pulse-cyan shrink-0" />
                <span className="text-primary text-xs font-mono font-semibold tracking-widest">AUTOMATION ACTIVE</span>
              </div>
            </div>

            {/* How I build: numbered timeline, no box */}
            <div>
              <p className="text-primary text-xs tracking-[0.3em] uppercase font-mono mb-3">HOW I BUILD</p>
              <ol>
                {buildSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4 pb-3 last:pb-0">
                    {i < buildSteps.length - 1 && (
                      <span className="absolute left-[17px] top-[36px] bottom-0 w-px bg-primary/35" />
                    )}
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-mono shrink-0"
                      style={{ background: "hsl(222 47% 4%)", border: `1.5px solid ${step.color}`, color: step.color, boxShadow: `0 0 14px ${step.color}40` }}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-foreground text-base font-semibold tracking-wide leading-tight">{step.title}</span>
                      <span className="block text-foreground/85 text-sm font-mono">{step.sub}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* IT and CRM share one row so their titles line up */}
            <div className="xl:col-span-2 grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-6 items-start">
              <div>
              <p className="text-primary text-xs tracking-[0.3em] uppercase font-mono mb-3">IT AND ADMIN OPERATIONS</p>
              <ul className="space-y-2">
                {itOps.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                    <CheckCircle size={15} style={{ color: "#00f0ff" }} className="shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              </div>
              <div>
              <p className="text-primary text-xs tracking-[0.3em] uppercase font-mono mb-3">CRM OPERATIONS</p>
              <ul className="space-y-2">
                {crmOps.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-foreground/90">
                    <CheckCircle size={15} style={{ color: "#00f0ff" }} className="shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              </div>
            </div>

            <div className="xl:col-span-2 grid grid-cols-3 gap-4 pt-4 text-center" style={{ borderTop: "1px solid hsl(191 100% 42% / 0.25)" }}>
              {[
                { n: "100+", l: "Workflows" },
                { n: "20+", l: "AI Agents" },
                { n: "10+", l: "Pipelines" },
              ].map((stat) => (
                <div key={stat.l}>
                  <p className="font-bold text-3xl leading-none" style={{ color: "#00f0ff", textShadow: "0 0 12px hsl(191 100% 42% / 0.6)" }}>{stat.n}</p>
                  <p className="text-foreground/80 text-xs font-mono mt-2">{stat.l}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM NAV PILLS ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="flex items-center justify-center gap-1 flex-wrap"
        >
          {bottomNav.map((item, i) => (
            <span key={item} className="flex items-center gap-1">
              <span
                className="px-4 py-1.5 rounded-full text-foreground/50 text-[10px] font-mono tracking-widest hover:text-primary cursor-default transition-colors duration-200"
                style={{ border: "1px solid hsl(215 30% 35% / 0.25)", background: "rgba(255,255,255,0.02)" }}
              >
                {item}
              </span>
              {i < bottomNav.length - 1 && <span className="text-foreground/15 text-xs">|</span>}
            </span>
          ))}
        </motion.div>

        {/* ── TAGLINE ──────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-6 pb-4"
        >
          <p className="text-foreground/50 text-sm font-mono tracking-wide">Less manual work.</p>
          <p
            className="font-bold text-xl tracking-wide"
            style={{ color: "#f59e0b", textShadow: "0 0 20px hsl(43 100% 55% / 0.45), 0 0 48px hsl(43 100% 55% / 0.2)" }}
          >
            Systems that keep running.
          </p>
        </motion.div>
      </div>
      </div>
    </section>
  );
};

export default Hero;
