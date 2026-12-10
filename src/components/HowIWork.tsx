import Waves from "@/components/Waves";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Play } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

// Content carried over unchanged from the previous hero (What I do, How I build, IT, CRM, stats).
const whatIDo = [
  { title: "Identify business processes", sub: "Find where the work slows down" },
  { title: "Eliminate repetitive tasks", sub: "Take manual steps off your team" },
  { title: "Build AI systems", sub: "For calls, leads, follow-up and business operations", em: "business operations" },
  { title: "Run lead operations", sub: "Sourcing, checking and sending" },
  { title: "Lead the tech", sub: "From the plan to daily upkeep" },
];

const buildSteps = [
  { title: "Map the Process", sub: "Find where time and leads are lost", color: "#00f0ff" },
  { title: "Design the System", sub: "Decide what AI handles", color: "#818cf8" },
  { title: "Build and Connect", sub: "Leads, calls, follow-up and records", color: "#34d399" },
  { title: "Run and Improve", sub: "Monitor, fix and keep it working", color: "#f59e0b" },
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

const stats = [
  { n: "100+", l: "Workflows" },
  { n: "20+", l: "AI Agents" },
  { n: "10+", l: "Pipelines" },
];

const label = "text-primary text-sm tracking-[0.3em] uppercase font-mono mb-5";

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3.5">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-base text-foreground/90">
        <CheckCircle size={18} className="shrink-0 mt-1 text-primary" />
        {item}
      </li>
    ))}
  </ul>
);

const HologramVideo = () => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => {
    setPlaying(true);
    ref.current?.play().catch(() => undefined);
  };
  return (
    <div className="relative w-full">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[28px] pointer-events-none" style={{ border: "1px solid hsl(191 100% 50% / 0.45)", boxShadow: "0 0 24px hsl(191 100% 50% / 0.18)" }} />
      <div className="relative rounded-3xl p-[7px]" style={{ background: "linear-gradient(145deg, #00e5ff, #8b5cf6)", boxShadow: "0 0 36px hsl(191 100% 50% / 0.4), 0 0 80px hsl(262 80% 60% / 0.28)" }}>
        <div className="relative rounded-[18px] overflow-hidden bg-black" style={{ aspectRatio: "3 / 4" }}>
          <video
            ref={ref}
            controls={playing}
            playsInline
            preload="none"
            poster="/video/architect-portrait-poster.jpg"
            className="absolute inset-0 w-full h-full object-cover"
            aria-label="Hologram video: how Vladimir builds AI systems"
            onEnded={() => setPlaying(false)}
          >
            <source src="/video/architect-portrait.mp4" type="video/mp4" />
          </video>
          {!playing && (
            <button type="button" onClick={play} aria-label="Play the hologram video" className="absolute inset-0 flex items-center justify-center group">
              <span className="w-[64px] h-[64px] rounded-full flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: "rgba(255,255,255,0.9)", boxShadow: "0 0 30px rgba(255,255,255,0.45)" }}>
                <Play size={26} className="text-[hsl(222_47%_8%)] ml-1" fill="currentColor" />
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const HowIWork = () => (
  <section id="about" className="relative px-6 md:px-12 lg:px-16 py-12 md:py-14 overflow-hidden">
    <Waves className="bottom-0" height={200} id="wvw" />
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionTitle title="How I Work" subtitle="From mapping the process to keeping the system running." />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.5fr)] gap-12 lg:gap-16 items-start">
        {/* LEFT: plain content, no boxes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-12 lg:order-2 lg:-mt-[4.2rem]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div>
              <p className={label}>What I do</p>
              <ul className="space-y-5">
                {whatIDo.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle size={22} className="shrink-0 mt-1 text-primary" />
                    <span>
                      <span className="block text-xl font-semibold text-foreground leading-snug">{item.title}</span>
                      <span className="block text-foreground/75 text-sm font-mono mt-1">
                        {"em" in item && item.em ? (
                          <>
                            {item.sub.replace(item.em, "")}
                            <span className="text-primary font-bold" style={{ textShadow: "0 0 10px hsl(191 100% 50% / 0.6)" }}>{item.em}</span>
                          </>
                        ) : (
                          item.sub
                        )}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={label}>How I build</p>
              <ol>
                {buildSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                    {i < buildSteps.length - 1 && <span className="absolute left-[21px] top-[44px] bottom-0 w-px bg-primary/35" />}
                    <span
                      className="w-11 h-11 rounded-full flex items-center justify-center text-base font-mono shrink-0"
                      style={{ background: "hsl(222 47% 4%)", border: `1.5px solid ${step.color}`, color: step.color, boxShadow: `0 0 14px ${step.color}40` }}
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-foreground text-xl font-semibold leading-tight">{step.title}</span>
                      <span className="block text-foreground/80 text-sm md:text-base font-mono mt-0.5">{step.sub}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div>
              <p className={label}>IT and admin operations</p>
              <List items={itOps} />
            </div>
            <div>
              <p className={label}>CRM operations</p>
              <List items={crmOps} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-2">
            {stats.map((st) => (
              <div key={st.l}>
                <p className="font-bold text-5xl leading-none" style={{ color: "#00f0ff", textShadow: "0 0 12px hsl(191 100% 42% / 0.6)" }}>{st.n}</p>
                <p className="text-foreground/80 text-sm font-mono mt-2">{st.l}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT: the hologram AI video */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-28 lg:order-1"
        >
          <HologramVideo />
        </motion.div>
      </div>
    </div>
  </section>
);

export default HowIWork;
