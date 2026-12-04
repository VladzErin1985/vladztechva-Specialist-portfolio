import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  SiN8N, SiAnthropic, SiNotion, SiSlack, SiZapier,
  SiMake, SiOpenai, SiGoogle, SiSupabase,
  SiFigma, SiVercel, SiAirtable,
} from "react-icons/si";
import { Mic, Send, BarChart3, Link2, Target, Workflow, LayoutDashboard, ClipboardList, Clapperboard, MailCheck, ShieldCheck, MapPinned, Phone, Mail } from "lucide-react";

type ToolIcon =
  | { type: "si"; component: React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }> }
  | { type: "lucide"; component: React.ComponentType<{ size?: number; className?: string; color?: string }>; color: string }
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
  { name: "Pipedrive", icon: { type: "lucide", component: Workflow, color: "#25CA3E" }, category: "CRM", color: "#25CA3E" },
  { name: "Retell AI", icon: { type: "lucide", component: Mic, color: "#818CF8" }, category: "Voice AI", color: "#818CF8" },
  { name: "Claude API", icon: { type: "si", component: SiAnthropic }, category: "AI", color: "#D97706" },
  { name: "Apollo.io", icon: { type: "lucide", component: Target, color: "#3B82F6" }, category: "Lead Gen", color: "#3B82F6" },
  { name: "Instantly", icon: { type: "lucide", component: Send, color: "#F97316" }, category: "Outreach", color: "#F97316" },
  { name: "Notion", icon: { type: "si", component: SiNotion }, category: "Knowledge Base", color: "#E2E8F0" },
  { name: "Slack", icon: { type: "si", component: SiSlack }, category: "Notifications", color: "#4A154B" },
  { name: "GoHighLevel", icon: { type: "lucide", component: BarChart3, color: "#2563EB" }, category: "CRM", color: "#2563EB" },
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
  { name: "Softr.io", icon: { type: "lucide", component: LayoutDashboard, color: "#5E6AD2" }, category: "Dashboard", color: "#5E6AD2" },
  { name: "AppSheet", icon: { type: "lucide", component: ClipboardList, color: "#34A853" }, category: "Field App", color: "#34A853" },
  { name: "AI Video", icon: { type: "lucide", component: Clapperboard, color: "#EC4899" }, category: "AI Video", color: "#EC4899" },
  { name: "MillionVerifier", icon: { type: "lucide", component: MailCheck, color: "#22C55E" }, category: "Email Verification", color: "#22C55E" },
  { name: "ZeroBounce", icon: { type: "lucide", component: ShieldCheck, color: "#FACC15" }, category: "Email Verification", color: "#FACC15" },
  { name: "Outscraper", icon: { type: "lucide", component: MapPinned, color: "#38BDF8" }, category: "Lead Data", color: "#38BDF8" },
  { name: "Quo", icon: { type: "lucide", component: Phone, color: "#A78BFA" }, category: "Business Phone", color: "#A78BFA" },
  { name: "Postmark", icon: { type: "lucide", component: Mail, color: "#FDE047" }, category: "Email Delivery", color: "#FDE047" },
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
      {/* AI system video, full-section background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <video
          src="/video/hero-ai-system.mp4"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[80%] w-auto max-w-full object-contain"
          style={{
            // soft edges so the smaller video blends into the section background
            maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)",
          }}
        />
        {/* Dark wash so the cards stay readable over video motion */}
        <div className="absolute inset-0" style={{ background: "hsl(222 47% 4% / 0.65)" }} />
        {/* Top seal also hides text baked into the footage */}
        <div className="absolute inset-x-0 top-0" style={{
          height: "22%",
          background: "linear-gradient(to bottom, hsl(222 47% 4%) 20%, transparent)",
        }} />
        <div className="absolute inset-x-0 bottom-0" style={{
          height: "18%",
          background: "linear-gradient(to top, hsl(222 47% 4%), transparent)",
        }} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <span className="inline-block text-primary text-xs font-semibold tracking-wider uppercase mb-3 px-4 py-1.5 rounded-full bg-primary/10">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Tools & <span className="text-primary">Technologies</span>
          </h2>
          <p className="text-muted-foreground text-base">
            The platforms and technologies I use daily to build powerful automations and systems.
          </p>
        </motion.div>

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
              whileHover={{ y: -6, scale: 1.06, rotateY: 360, boxShadow: "0 16px 40px hsl(191 100% 42% / 0.22), 0 0 0 1px hsl(191 100% 42% / 0.5)" }}
              transition={{ duration: 0.55, ease: "easeInOut" }}
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl glass-card cursor-default"
              style={{ perspective: 1000 }}
            >
              <span className="transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                <ToolIcon icon={tool.icon} color={tool.color} size={28} />
              </span>
              <div className="text-center">
                <p className="text-sm font-semibold text-foreground">{tool.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{tool.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Marquee */}
        <div className="relative overflow-hidden group">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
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
