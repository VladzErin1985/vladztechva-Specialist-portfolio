import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Waves from "@/components/Waves";
import Cityscape from "@/components/Cityscape";
import { ArrowRight, MapPin, Play, Volume2, Maximize, X } from "lucide-react";

const Hero = () => {
  const [open, setOpen] = useState(false);

  // Lightbox: close on Escape and lock page scroll while it is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <section id="home" className="relative z-20">
      {/* Background: deep navy with violet and cyan glow */}
      <div className="absolute inset-0 z-0" style={{ background: "hsl(222 47% 4%)", maskImage: "linear-gradient(to bottom, #000 62%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 100%)" }}>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(34% 70% at 45% 48%, hsl(214 100% 50% / 0.38), transparent 72%), radial-gradient(55% 60% at 48% 42%, hsl(262 80% 45% / 0.30), transparent 70%), radial-gradient(40% 45% at 92% 12%, hsl(191 100% 42% / 0.20), transparent 70%), radial-gradient(45% 40% at 5% 95%, hsl(191 100% 42% / 0.14), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(191 100% 42%) 1px,transparent 1px), linear-gradient(90deg,hsl(191 100% 42%) 1px,transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none" style={{ maskImage: "linear-gradient(to right, transparent 10%, #000 55%), linear-gradient(to bottom, #000 55%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, transparent 10%, #000 55%)" }}>
        <Cityscape className="absolute bottom-0 inset-x-0 w-full h-[96%] opacity-[0.55] blur-[1px]" />
      </div>
      <Waves className="bottom-[-210px]" height={300} id="wvh" />

      <div className="relative z-10 w-full px-6 md:px-12 lg:px-[4.5%] pt-24 lg:pt-[7.5vw] pb-10 lg:pb-0">
        <div className="max-w-[1500px] mx-auto flex flex-col gap-10 lg:gap-0 lg:block relative lg:h-[clamp(500px,40vw,610px)]">
          {/* LEFT: headline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="order-2 lg:absolute lg:left-0 lg:top-[1.5vw] lg:w-[36%]"
          >
            <p className="font-mono text-xs md:text-sm tracking-[0.35em] uppercase mb-4">
              <span className="text-primary">Automate</span>
              <span className="text-foreground/40"> • </span>
              <span className="text-primary">Optimize</span>
              <span className="text-foreground/40"> • </span>
              <span style={{ color: "#a78bfa" }}>Grow</span>
            </p>
            <h1 className="font-bold leading-[1.0] tracking-tight" style={{ fontSize: "clamp(2.8rem, 5.6vw, 4.8rem)" }}>
              <span className="block text-foreground">Lead &amp; Voice</span>
              <span
                className="block"
                style={{
                  background: "linear-gradient(90deg, #00f0ff 0%, #38bdf8 45%, #8b5cf6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 24px hsl(191 100% 50% / 0.35))",
                }}
              >
                AI Systems
              </span>
            </h1>
            <p className="mt-5 max-w-[410px] text-[16.5px] text-foreground/90 leading-relaxed">
              I identify the business processes that slow a team down, remove the repetitive tasks, and build the AI systems for lead generation, voice reception and business operations.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <motion.a
                href="#projects"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm"
                style={{
                  background: "linear-gradient(90deg, #00e5ff 0%, #6d7bff 100%)",
                  color: "hsl(222 47% 4%)",
                  boxShadow: "0 0 28px hsl(191 100% 50% / 0.45)",
                }}
              >
                View My Portfolio <ArrowRight size={16} />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-foreground"
                style={{ border: "1px solid hsl(191 100% 50% / 0.55)", boxShadow: "0 0 16px hsl(191 100% 50% / 0.15), inset 0 0 14px hsl(191 100% 50% / 0.08)" }}
              >
                Hire Me
              </motion.a>
            </div>
            <div className="mt-8">
              <p
                className="font-extrabold tracking-tight leading-none"
                style={{
                  fontSize: "clamp(2rem, 3.4vw, 3.1rem)",
                  background: "linear-gradient(90deg, #ffffff 0%, #7dd3fc 55%, #a78bfa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  filter: "drop-shadow(0 0 18px hsl(191 100% 50% / 0.35))",
                }}
              >
                Vladimir C. Napigkit
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {["AI Automation Architect", "AI Lead Tech"].map((t) => (
                  <span
                    key={t}
                    className="px-4 py-1.5 rounded-full text-sm md:text-base font-semibold text-foreground"
                    style={{ border: "1px solid hsl(191 100% 50% / 0.6)", background: "hsl(191 100% 50% / 0.08)", boxShadow: "0 0 16px hsl(191 100% 50% / 0.25), inset 0 0 10px hsl(191 100% 50% / 0.08)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-3 flex items-center gap-2 text-foreground/55 text-xs font-mono">
              <MapPin size={12} className="text-primary" />
              Zamboanga City, Philippines · UTC+8
            </p>
          </motion.div>

          {/* CENTRE: the Neon avatar, still (no animation) */}
          <div className="order-1 relative h-[420px] sm:h-[480px] flex items-end justify-center lg:absolute lg:left-[45%] lg:-translate-x-1/2 lg:bottom-[-5vw] lg:h-[clamp(480px,45vw,700px)] lg:w-auto lg:z-20 pointer-events-none">
            <img
              src="/images/avatar-neon.png"
              alt="Vladimir Napigkit, AI Automation Architect"
              className="h-full w-auto max-w-none object-contain"
              style={{ maskImage: "radial-gradient(ellipse 62% 66% at 50% 46%, #000 52%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 62% 66% at 50% 46%, #000 52%, transparent 100%)" }}
            />
          </div>

          {/* RIGHT: AI video card, neon double frame, caption pill overlapping its bottom edge */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="order-3 flex flex-col items-center lg:absolute lg:right-0 lg:top-[3.2vw] lg:w-[35.5%] lg:z-30"
          >
            <div className="relative w-full max-w-[520px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[28px] pointer-events-none"
                style={{ border: "1px solid hsl(191 100% 50% / 0.45)", boxShadow: "0 0 24px hsl(191 100% 50% / 0.18)" }}
              />
              {["-top-3 -left-3", "-top-3 -right-3", "-bottom-3 -left-3", "-bottom-3 -right-3"].map((pos) => (
                <span key={pos} aria-hidden="true" className={`absolute ${pos} w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_hsl(191_100%_50%)]`} />
              ))}
              <div
                className="relative rounded-3xl p-[7px]"
                style={{
                  background: "linear-gradient(145deg, #00e5ff, #8b5cf6)",
                  boxShadow: "0 0 36px hsl(191 100% 50% / 0.45), 0 0 80px hsl(262 80% 60% / 0.3)",
                }}
              >
                <div className="relative rounded-[18px] overflow-hidden bg-black" style={{ aspectRatio: "5 / 4" }}>
                  <img src="/video/portfolio-landscape-poster.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-8 flex items-center gap-3 text-[11px] font-mono text-white/90" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>
                    <Play size={11} fill="currentColor" />
                    <span>0:00 / 2:40</span>
                    <span className="flex-1 h-[3px] rounded-full bg-white/25" />
                    <Volume2 size={14} />
                    <Maximize size={13} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label="Play the AI receptionist and lead generation video"
                    className="absolute inset-0 flex items-center justify-center group"
                  >
                    <span
                      className="w-[68px] h-[68px] rounded-full flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ background: "rgba(255,255,255,0.9)", boxShadow: "0 0 30px rgba(255,255,255,0.45)" }}
                    >
                      <Play size={28} className="text-[hsl(222_47%_8%)] ml-1" fill="currentColor" />
                    </span>
                  </button>
                </div>
              </div>
              {[
                { n: "100+", l: "Workflows", pos: "-top-8 -left-8" },
                { n: "20+", l: "AI Agents", pos: "-top-8 -right-4" },
                { n: "10+", l: "Pipelines", pos: "-bottom-6 -right-4" },
              ].map((c) => (
                <div
                  key={c.l}
                  className={`absolute ${c.pos} z-10 px-4 py-2 rounded-2xl text-center`}
                  style={{ border: "1px solid hsl(191 100% 50% / 0.55)", background: "hsl(222 47% 6% / 0.92)", backdropFilter: "blur(6px)", boxShadow: "0 0 20px hsl(191 100% 50% / 0.3)" }}
                >
                  <p className="font-bold text-2xl leading-none" style={{ color: "#00f0ff", textShadow: "0 0 12px hsl(191 100% 42% / 0.7)" }}>{c.n}</p>
                  <p className="text-foreground/80 text-[10px] font-mono mt-1">{c.l}</p>
                </div>
              ))}
              <div
                className="absolute left-[3%] -bottom-8 flex items-center gap-3 px-5 py-2.5 rounded-full text-xs font-mono tracking-wider text-foreground/95 whitespace-nowrap"
                style={{ border: "1px solid hsl(191 100% 50% / 0.5)", background: "hsl(222 47% 7% / 0.92)", backdropFilter: "blur(6px)", boxShadow: "0 0 18px hsl(191 100% 50% / 0.2)" }}
              >
                <span className="flex items-end gap-[3px] h-4" aria-hidden="true">
                  {[6, 12, 8, 14, 7].map((h, i) => (
                    <span key={i} className="w-[3px] rounded-full bg-primary" style={{ height: h }} />
                  ))}
                </span>
                AI Receptionist + AI Lead Generation
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="AI receptionist and lead generation video"
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
            style={{ background: "rgba(2,6,16,0.88)", backdropFilter: "blur(6px)" }}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close video"
              className="absolute top-4 right-4 md:top-6 md:right-6 w-11 h-11 rounded-full flex items-center justify-center text-foreground"
              style={{ border: "1px solid hsl(191 100% 50% / 0.6)", background: "hsl(222 47% 7% / 0.9)", boxShadow: "0 0 18px hsl(191 100% 50% / 0.3)" }}
            >
              <X size={20} />
            </button>
            <div
              className="rounded-2xl p-[5px]"
              style={{
                background: "linear-gradient(145deg, #00e5ff, #8b5cf6)",
                boxShadow: "0 0 50px hsl(191 100% 50% / 0.4), 0 0 100px hsl(262 80% 60% / 0.3)",
                width: "min(94vw, calc((100vh - 4rem) * 16 / 9))",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src="/video/portfolio-full-landscape.mp4"
                poster="/video/portfolio-landscape-poster.jpg"
                controls
                autoPlay
                playsInline
                className="block w-full rounded-xl bg-black"
                style={{ aspectRatio: "16 / 9" }}
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Hero;
