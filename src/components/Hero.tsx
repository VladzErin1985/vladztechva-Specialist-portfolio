import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, CheckCircle } from "lucide-react";

// ── What I do (right column, top card) ────────────────────────────────────────
const whatIDo = [
  "Identify business processes",
  "Eliminate repetitive tasks",
  "Build AI systems",
  "Run lead operations",
  "Lead the tech",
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

      {/* ── BACKGROUND: hero video + layered overlays ───────────────────────── */}
      <div className="absolute inset-0 z-0" style={{ background: "hsl(222 47% 4%)" }}>
        {/* object-cover — fills the full container with zero letterbox gaps.
            (object-contain was tried but left a visible seam/line on some viewport
            aspect ratios where the fit was just slightly off — cover avoids that
            failure mode entirely by never leaving any unfilled edge.) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center center" }}
        >
          <source src="/video/hero-ai-system.mp4" type="video/mp4" />
        </video>

        {/* Uniform dark wash — lightened so the video reads clearly instead of
            washing out; the directional gradient below still darkens the text
            side enough for the panels to stay legible */}
        <div className="absolute inset-0" style={{ background: "hsl(222 47% 4% / 0.15)" }} />

        {/* Main directional gradient — left open, right sealed. Lightened across
            the board vs. the original pass so the video stays visible everywhere,
            still darkening progressively toward the right where the pipeline card sits. */}
        <div className="absolute inset-0" style={{
          background: `linear-gradient(to right,
            hsl(222 47% 4% / 0.02) 0%,
            hsl(222 47% 4% / 0.12) 25%,
            hsl(222 47% 4% / 0.25) 48%,
            hsl(222 47% 4% / 0.55) 68%,
            hsl(222 47% 4% / 0.80) 80%)`
        }} />

        {/* Top seal — hides baked-in image text */}
        <div className="absolute inset-x-0 top-0 h-44" style={{
          background: "linear-gradient(to bottom, hsl(222 47% 4%) 0%, hsl(222 47% 4%/0.88) 35%, transparent 100%)"
        }} />

        {/* Bottom seal */}
        <div className="absolute inset-x-0 bottom-0 h-52" style={{
          background: "linear-gradient(to top, hsl(222 47% 4%) 0%, hsl(222 47% 4%/0.9) 35%, transparent 100%)"
        }} />

        {/* Subtle cyan vignette on far right edge */}
        <div className="absolute inset-y-0 right-0 w-px"
          style={{ background: "hsl(191 100% 42% / 0.15)", boxShadow: "0 0 80px 40px hsl(191 100% 42% / 0.04)" }}
        />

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
      <div className="relative z-10 w-full max-w-[1640px] mx-auto px-6 md:px-12 pt-24 pb-8">

        {/* ── HEADLINE: who I am ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col items-center text-center gap-3 mb-8"
        >
          <p className="text-primary/75 text-[11px] tracking-[0.34em] uppercase font-mono drop-shadow-[0_0_8px_hsl(191_100%_42%/0.4)]">
            AI SYSTEMS FOR GROWING BUSINESSES
          </p>
          <h1 className="font-bold tracking-normal" style={{ fontSize: "clamp(1.8rem, 5.5vw, 4rem)", lineHeight: 1.05 }}>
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
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_3px_minmax(0,1fr)] gap-8 lg:gap-12 items-stretch mb-10">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-primary/80 text-[13px] tracking-[0.28em] uppercase font-mono text-center">
              AI RECEPTIONIST + AI LEAD GENERATION
            </p>
            <div className="relative w-full aspect-square lg:aspect-auto lg:flex-1 lg:min-h-[620px]">
            <video
              controls
              playsInline
              preload="none"
              poster="/video/portfolio-portrait-poster.jpg"
              className="absolute inset-0 w-full h-full object-cover rounded-[28px] bg-black ring-2 ring-primary/50 shadow-[0_0_55px_hsl(191_100%_42%/0.35)]"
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
            className="flex flex-col justify-between gap-6 lg:pl-0 xl:pl-8"
            style={{
              textShadow: "0 0 2px #000, 0 2px 10px #000",
              background: "radial-gradient(ellipse closest-side at 45% 50%, hsl(222 47% 4% / 0.85) 35%, hsl(222 47% 4% / 0.5) 70%, transparent 100%)",
            }}
          >
            {/* What I do: open list with an accent rule, no box */}
            <div className="pl-7">
              <p className="text-primary text-base tracking-[0.3em] uppercase font-mono mb-3">WHAT I DO</p>
              <ul className="space-y-2.5">
                {whatIDo.map((item) => (
                  <li key={item} className="flex items-center gap-4 text-2xl xl:text-[2.1rem] xl:leading-tight font-semibold text-foreground tracking-wide">
                    <CheckCircle size={28} style={{ color: "#00f0ff" }} className="shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary pulse-cyan shrink-0" />
                <span className="text-primary text-sm font-mono font-semibold tracking-widest">AUTOMATION ACTIVE</span>
              </div>
            </div>

            {/* How I build: numbered timeline, no box */}
            <div className="pl-7">
              <p className="text-primary text-base tracking-[0.3em] uppercase font-mono mb-3">HOW I BUILD</p>
              <ol>
                {buildSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-5 pb-4 last:pb-0">
                    {i < buildSteps.length - 1 && (
                      <span className="absolute left-[23px] top-[48px] bottom-0 w-px bg-primary/35" />
                    )}
                    <span
                      className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-mono shrink-0"
                      style={{ background: "hsl(222 47% 4%)", border: `1.5px solid ${step.color}`, color: step.color, boxShadow: `0 0 14px ${step.color}40` }}
                    >
                      {i + 1}
                    </span>
                    <span className="min-w-0 pt-1">
                      <span className="block text-foreground text-2xl xl:text-[1.85rem] font-semibold tracking-wide leading-tight">{step.title}</span>
                      <span className="block text-foreground/85 text-base xl:text-[1.2rem] font-mono mt-1">{step.sub}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 ml-7" style={{ borderTop: "1px solid hsl(191 100% 42% / 0.25)" }}>
              {[
                { n: "30+", l: "Workflows" },
                { n: "10", l: "AI Agents" },
                { n: "3", l: "Pipelines" },
              ].map((stat) => (
                <div key={stat.l}>
                  <p className="font-bold text-5xl xl:text-[3.4rem] leading-none" style={{ color: "#00f0ff", textShadow: "0 0 12px hsl(191 100% 42% / 0.6)" }}>{stat.n}</p>
                  <p className="text-foreground/80 text-sm xl:text-base font-mono mt-2">{stat.l}</p>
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
    </section>
  );
};

export default Hero;
