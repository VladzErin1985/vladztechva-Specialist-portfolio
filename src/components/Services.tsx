import Waves from "@/components/Waves";
import { motion } from "framer-motion";
import { Building2, Bot, Zap, Globe, Network, Phone, Layers, Clapperboard, Code2 } from "lucide-react";
import { useInView } from "react-intersection-observer";
import SectionTitle from "@/components/SectionTitle";

// Short versions of the existing service descriptions (same claims, fewer words).
const services = [
  { icon: Network, title: "Multi-Agent Orchestration", description: "Outbound, reply triage, qualification and tier routing agents working together through n8n." },
  { icon: Phone, title: "Voice AI Integration", description: "Retell AI voice agents: outbound calling, call analysis and Pipedrive sync from every call." },
  { icon: Zap, title: "n8n Workflow Architecture", description: "Production n8n workflows: webhooks, multi-branch routing, lead scoring, Notion and Slack." },
  { icon: Bot, title: "AI Agent Development", description: "Purpose-built AI agents for lead qualification, email drafting, reply triage and call QA." },
  { icon: Building2, title: "CRM Pipeline Engineering", description: "Pipedrive and Momentum AMS pipelines, stage routing, custom fields and automation triggers." },
  { icon: Globe, title: "GHL Systems & Funnels", description: "GoHighLevel setups: pipelines, funnels, quiz builders, A2P 10DLC, snapshots and round robin." },
  { icon: Layers, title: "Funnel Design & Integration", description: "Conversion funnels connected end to end: form, AI qualification, CRM stage and follow-up." },
  { icon: Code2, title: "Custom Website Design", description: "Business websites with an embedded AI voice assistant synced back to your CRM." },
  { icon: Clapperboard, title: "AI Video Building & Editing", description: "Building and editing AI video (brand pieces, product demos, avatar-led sales video), combined with automation so it is produced, sent and followed up end to end." },
];

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const itemVariants = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const Services = () => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" className="relative px-6 md:px-12 lg:px-16 py-12 md:py-14 overflow-hidden" ref={ref}>
      <Waves className="bottom-[-60px]" height={200} id="wvs" />
      {/* soft violet wave glow behind the cards */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(55% 45% at 85% 60%, hsl(262 80% 45% / 0.22), transparent 70%), radial-gradient(45% 40% at 10% 35%, hsl(191 100% 42% / 0.12), transparent 70%)",
          // fade in from the top so there is no hard edge against the section above
          maskImage: "linear-gradient(to bottom, transparent, #000 30%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 30%)",
        }}
      />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionTitle title="My Expertise" subtitle="Comprehensive AI automation solutions for your business needs." />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="flex items-start gap-4 rounded-xl p-5 border border-primary/30 bg-[linear-gradient(145deg,hsl(191_100%_50%/0.07),hsl(262_80%_60%/0.05))] shadow-[0_0_20px_hsl(191_100%_50%/0.08)] hover:shadow-[0_0_28px_hsl(191_100%_50%/0.25)] transition-shadow"
            >
              <s.icon size={30} strokeWidth={1.6} className="text-primary shrink-0 mt-1" />
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm text-foreground/70 mt-1.5 leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
