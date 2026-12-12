import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import Waves from "@/components/Waves";
import { useInView } from "react-intersection-observer";
import {
  SiN8N, SiNotion, SiSlack, SiZapier,
  SiMake, SiOpenai, SiGoogle, SiSupabase,
  SiFigma, SiVercel, SiAirtable,
} from "react-icons/si";
import { Link2 } from "lucide-react";

type ToolIcon =
  | { type: "si"; component: React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }> }
  | { type: "lucide"; component: React.ComponentType<{ size?: number; className?: string; color?: string }>; color: string }
  | { type: "img"; src: string }
  | { type: "custom"; component: React.ComponentType<{ size?: number; color?: string }>; color: string };

// Custom mark for Momentum AMS — three ascending slanted bars, matching their brand icon
const MomentumMark = ({ size = 28, color = "#4361EE" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="13" width="4" height="8" rx="2" transform="rotate(-18 5 17)" fill={color} />
    <rect x="9.5" y="7" width="4" height="14" rx="2" transform="rotate(-18 11.5 14)" fill={color} />
    <rect x="16" y="1" width="4" height="20" rx="2" transform="rotate(-18 18 11)" fill={color} />
  </svg>
);

interface Tool {
  name: string;
  icon: ToolIcon;
  category: string;
  color: string;
}

const tools: Tool[] = [
  { name: "n8n", icon: { type: "si", component: SiN8N }, category: "Automation", color: "#EA4B71" },
  { name: "Pipedrive", icon: { type: "img", src: "/images/tools/pipedrive.png" }, category: "CRM", color: "#25CA3E" },
  { name: "Retell AI", icon: { type: "img", src: "/images/tools/retell.png" }, category: "Voice AI", color: "#818CF8" },
  { name: "Apollo.io", icon: { type: "img", src: "/images/tools/apollo.svg" }, category: "Lead Gen", color: "#3B82F6" },
  { name: "Instantly", icon: { type: "img", src: "/images/tools/instantly.png" }, category: "Outreach", color: "#F97316" },
  { name: "Notion", icon: { type: "si", component: SiNotion }, category: "Knowledge Base", color: "#E2E8F0" },
  { name: "Slack", icon: { type: "si", component: SiSlack }, category: "Notifications", color: "#4A154B" },
  { name: "GoHighLevel", icon: { type: "img", src: "/images/tools/ghl.png" }, category: "CRM", color: "#2563EB" },
  { name: "Momentum AMS", icon: { type: "custom", component: MomentumMark, color: "#4361EE" }, category: "CRM", color: "#4361EE" },
  { name: "Zapier", icon: { type: "si", component: SiZapier }, category: "Automation", color: "#FF4A00" },
  { name: "Make.com", icon: { type: "si", component: SiMake }, category: "Automation", color: "#9B4DCA" },
  { name: "OpenAI", icon: { type: "si", component: SiOpenai }, category: "AI", color: "#10A37F" },
  { name: "Webhooks", icon: { type: "lucide", component: Link2, color: "#06B6D4" }, category: "Integration", color: "#06B6D4" },
  { name: "Google Workspace", icon: { type: "si", component: SiGoogle }, category: "Productivity", color: "#4285F4" },
  { name: "Supabase", icon: { type: "si", component: SiSupabase }, category: "Database", color: "#3ECF8E" },
  { name: "Figma", icon: { type: "si", component: SiFigma }, category: "Design", color: "#F24E1E" },
  { name: "Vercel", icon: { type: "si", component: SiVercel }, category: "Deploy", color: "#E2E8F0" },
  { name: "Airtable", icon: { type: "si", component: SiAirtable }, category: "Database", color: "#FCB400" },
  { name: "Softr.io", icon: { type: "img", src: "/images/tools/softr.png" }, category: "Dashboard", color: "#5E6AD2" },
  { name: "AppSheet", icon: { type: "img", src: "/images/tools/appsheet.png" }, category: "Field App", color: "#34A853" },
  { name: "Higgsfield", icon: { type: "img", src: "/images/tools/higgsfield.png" }, category: "AI Video", color: "#EC4899" },
  { name: "HeyGen", icon: { type: "img", src: "/images/tools/heygen.ico" }, category: "AI Avatars", color: "#EC4899" },
  { name: "MillionVerifier", icon: { type: "img", src: "/images/tools/millionverifier.ico" }, category: "Email Verification", color: "#22C55E" },
  { name: "ZeroBounce", icon: { type: "img", src: "/images/tools/zerobounce.webp" }, category: "Email Verification", color: "#FACC15" },
  { name: "Outscraper", icon: { type: "img", src: "/images/tools/outscraper.png" }, category: "Lead Data", color: "#38BDF8" },
  { name: "Quo", icon: { type: "img", src: "/images/tools/quo.png" }, category: "Business Phone", color: "#A78BFA" },
  { name: "Postmark", icon: { type: "img", src: "/images/tools/postmark.png" }, category: "Email Delivery", color: "#FDE047" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { type: "spring" as const, stiffness: 400, damping: 20 } },
};

const marqueeTools = [...tools, ...tools, ...tools];

const ToolIcon = ({ icon, color, size = 28 }: { icon: ToolIcon; color: string; size?: number }) => {
  if (icon.type === "img") {
    return <img src={icon.src} alt="" width={size} height={size} loading="lazy" draggable={false} className="object-contain" style={{ width: size, height: size, borderRadius: size * 0.22 }} />;
  }
  if (icon.type === "si") {
    const Icon = icon.component;
    return <Icon size={size} style={{ color }} />;
  }
  const Icon = icon.component as React.ComponentType<{ size?: number; color?: string }>;
  return <Icon size={size} color={color} />;
};


const Tools = () => {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="tools" className="section-padding relative overflow-hidden" ref={ref}>
      {/* AI system video: full section height, from the bottom edge of My Expertise down */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <video
          src="/video/hero-ai-system.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Lighter wash: cards stay readable, video stays sharp */}
        <div className="absolute inset-0" style={{ background: "hsl(222 47% 4% / 0.45)" }} />
        {/* Theme-colour blends painted over the video edges (works in every browser, no hard lines) */}
        <div className="absolute inset-x-0 top-0" style={{ height: "35%", background: "linear-gradient(to bottom, hsl(222 47% 4%) 0%, hsl(222 47% 4% / 0.85) 25%, hsl(222 47% 4% / 0.4) 65%, transparent 100%)" }} />
        <div className="absolute inset-x-0 bottom-0" style={{ height: "40%", background: "linear-gradient(to top, hsl(222 47% 4%) 0%, hsl(222 47% 4% / 0.85) 30%, hsl(222 47% 4% / 0.4) 70%, transparent 100%)" }} />
        <div className="absolute inset-y-0 left-0" style={{ width: "12%", background: "linear-gradient(to right, hsl(222 47% 4%), transparent)" }} />
        <div className="absolute inset-y-0 right-0" style={{ width: "12%", background: "linear-gradient(to left, hsl(222 47% 4%), transparent)" }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <Waves className="bottom-0" height={220} id="wvt" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle title="Tools & Technologies" eyebrow="Tech Stack" subtitle="The platforms and technologies I use daily to build powerful automations and systems." />

        {/* Icon grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-16"
        >
          {tools.map((tool) => (
            <motion.div
              key={tool.name}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.1 }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="group flex flex-col items-center gap-3 p-3 cursor-default"
              style={{ perspective: 1000 }}
            >
              <span className="transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(0,240,255,0.55)]">
                <ToolIcon icon={tool.icon} color={tool.color} size={40} />
              </span>
              <div className="text-center">
                <p className="text-sm font-semibold text-foreground">{tool.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{tool.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Marquee */}
        <div
          className="relative overflow-hidden group"
          style={{
            // see-through side fade instead of solid panels, so no box shows over the video
            maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <div className="flex gap-6 animate-marquee group-hover:[animation-play-state:paused]">
            {marqueeTools.map((tool, i) => (
              <div
                key={`${tool.name}-${i}`}
                className="flex items-center gap-2 px-4 py-2 rounded-full glass-card shrink-0"
              >
                <ToolIcon icon={tool.icon} color={tool.color} size={16} />
                <span className="text-sm font-medium text-foreground whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
