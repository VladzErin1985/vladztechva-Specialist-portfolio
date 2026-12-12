import { useState, useEffect, useRef } from "react";
import SectionTitle from "@/components/SectionTitle";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import cyberpunkWorkstation from "@/assets/cyberpunk_workstation.jpeg";
import { ExternalLink, Bot, Workflow, Mail, Database, FileText, BarChart3, ArrowUpRight, Building2, Zap, LayoutGrid, Repeat, Settings, Circle, CheckCircle, Network, ZoomIn, X, ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { useInView } from "react-intersection-observer";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import imgAIContent from "@/assets/AI_Content_Repurposing.png";
import imgFinancialExport from "@/assets/make_Automated_Financial_Export_Pipeline.png";
import imgGmailRouting from "@/assets/make_Gmail_Attachment_Routing.png";
import imgN8nGmail from "@/assets/n8n_Gmail_Attachments.png";
import imgFBAgent from "@/assets/n8n_FB_AI_Agent.png";
import imgCustomerOrders from "@/assets/n8n_Customer_Orders.png";
import imgRAGSupabase from "@/assets/n8n_RAG_Supabase.png";
import imgJoeyPhase1 from "@/assets/joey_phase1.png";
import imgJoeyPhase2 from "@/assets/joey_phase2.png";
import imgNirvanaLogo from "@/assets/nirvana-logo.jpg";

// Real client logo used as a project icon — same size/className contract as the lucide icons
const NirvanaIcon = ({ size = 18, className }: { size?: number; className?: string }) => (
  <img
    src={imgNirvanaLogo}
    alt=""
    className={className}
    style={{ width: size, height: size, objectFit: "contain" }}
  />
);

// Bulk-load every Konsier system screenshot — avoids 33 individual import lines
const konsierAssets = import.meta.glob("@/assets/konsier/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const ks = (slug: string): string => {
  const entry = Object.entries(konsierAssets).find(([path]) => path.endsWith(`/${slug}.png`));
  return entry ? entry[1] : "";
};

// Bulk-load every Heavens Wellness system screenshot
const heavensAssets = import.meta.glob("@/assets/heavens/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const hw = (slug: string): string => {
  const entry = Object.entries(heavensAssets).find(([path]) => path.endsWith(`/${slug}.png`));
  return entry ? entry[1] : "";
};

type KonsierItem = { slug: string; label: string; nodes: string; description: string };
type KonsierLane = { name: string; items: KonsierItem[] };

const konsierLanes: KonsierLane[] = [
  {
    name: "Core Infrastructure",
    items: [
      { slug: "ks-err", label: "KS-ERR — Error Handler", nodes: "4 nodes", description: "Catches every workflow failure system-wide and posts the details straight to Slack." },
      { slug: "ks-pd-events", label: "KS-PD-EVENTS — Pipedrive Webhook Receiver", nodes: "15 nodes", description: "The silent router — every Pipedrive stage change gets read here and sent to whichever workflow should handle it next." },
    ],
  },
  {
    name: "Entry Lanes — Lead Capture",
    items: [
      { slug: "ks-wf3", label: "KS-WF3 — Website Contact Form", nodes: "12 nodes", description: "A site form submission creates the Person + Deal in Pipedrive and alerts the team in Slack." },
      { slug: "ks-wf-cal", label: "KS-WF-CAL — Calendly → Pipedrive", nodes: "29 nodes", description: "A 4-branch booking router that handles demo, kickoff, check-in, and 30-day review calls differently." },
      { slug: "ks-wf6", label: "KS-WF6 — Daily Outbound Pipeline (Apollo)", nodes: "29 nodes", description: "Scrapes Apollo across 5 verticals nightly, scores each lead, drafts an AI email, and sends it through Instantly." },
      { slug: "ks-wf1", label: "KS-WF1 — Email Reply Handler", nodes: "18 nodes", description: "Every Instantly reply gets classified by AI and routed to one of 6 outcomes — hot lead, objection, unsubscribe, and more." },
      { slug: "ks-wf5", label: "KS-WF5 — LinkedIn Reply Handler", nodes: "11 nodes", description: "The same reply-classification pattern as WF1, applied to LinkedIn replies coming in through HeyReach." },
    ],
  },
  {
    name: "Qualification & Voice",
    items: [
      { slug: "ks-wf2", label: "KS-WF2 — Retell Voice Qualify", nodes: "31 nodes", description: "A Retell AI call event triggers the qualification agent, which updates Pipedrive and logs the call to Notion." },
      { slug: "ks-a2", label: "KS-A2 — Tier Routing", nodes: "11 nodes", description: "Turns call volume into a tier score, updates the deal's stage, and alerts the matching Slack channel." },
      { slug: "ks-wf20", label: "KS-WF20 — Speed-to-Lead Callback", nodes: "13 nodes", description: "Detects a missed inbound call and fires an automatic callback attempt right away." },
    ],
  },
  {
    name: "Closer Copilot Suite",
    items: [
      { slug: "ks-a4", label: "KS-A4 — Stalled Deal Alert", nodes: "6 nodes", description: "Flags any deal that's gone more than 7 days with no activity." },
      { slug: "ks-a4a", label: "KS-A4a — Pre-Call Brief", nodes: "12 nodes", description: "Builds a briefing document ahead of every strategy call so the closer walks in prepared." },
      { slug: "ks-a4b", label: "KS-A4b — Post-Call Summary", nodes: "11 nodes", description: "Auto-summarizes the call the moment it ends, no manual note-taking required." },
      { slug: "ks-a4c", label: "KS-A4c — Objection Mining", nodes: "9 nodes", description: "Surfaces recurring objection patterns across recent calls so the pitch keeps improving." },
    ],
  },
  {
    name: "Onboarding & Billing",
    items: [
      { slug: "ks-wf4", label: "KS-WF4 — Stripe → Onboarding Chain", nodes: "14 nodes", description: "A successful Stripe payment sets the billing cadence and kicks off the onboarding sequence." },
      { slug: "ks-wf4b", label: "KS-WF4B — Closed-Won Handoff", nodes: "9 nodes", description: "Continues the handoff from a closed-won deal straight into the onboarding intake." },
      { slug: "ks-a6", label: "KS-A6 — Onboarding Drafter", nodes: "7 nodes", description: "Drafts the client's onboarding document automatically from their intake data." },
      { slug: "ks-wf17", label: "KS-WF17 — Deliverability Monitor", nodes: "15 nodes", description: "Watches email sending health across every mailbox and flags deliverability risk early." },
      { slug: "ks-wf18", label: "KS-WF18 — Dunning Recovery", nodes: "34 nodes", description: "A cadence-aware failed-payment recovery sequence that escalates in stages instead of one blunt retry." },
    ],
  },
  {
    name: "Post-Call & Customer Ops",
    items: [
      { slug: "ks-wf7", label: "KS-WF7 — Customer Call QA", nodes: "12 nodes", description: "An AI agent reads every call transcript and flags red-flag calls for human review." },
      { slug: "ks-wf22", label: "KS-WF22 — Review Request SMS", nodes: "13 nodes", description: "Sends a review-request text automatically once service is completed." },
      { slug: "ks-a10", label: "KS-A10 — Review Response Drafter", nodes: "9 nodes", description: "Drafts a response to an incoming customer review, ready for a quick human approval." },
      { slug: "ks-a5", label: "KS-A5 — Hot Lead Trigger", nodes: "7 nodes", description: "Flags a lead as hot the instant it qualifies, so follow-up happens in real time, not the next day." },
    ],
  },
  {
    name: "Reporting & Ops",
    items: [
      { slug: "ks-a7", label: "KS-A7 — Bookkeeping Reconciler", nodes: "13 nodes", description: "Runs a weekly reconciliation between Stripe payments and QuickBooks records." },
      { slug: "ks-a8", label: "KS-A8 — Founder Brief Writer", nodes: "11 nodes", description: "Writes a weekly founder brief and delivers it straight to Notion and a Slack DM." },
      { slug: "ks-wf-usage", label: "KS-WF-USAGE — Call Usage Metering", nodes: "9 nodes", description: "Meters call usage against every client's plan for accurate billing." },
      { slug: "ks-wf-meter-reset", label: "KS-WF-METER-RESET — Monthly Reset", nodes: "6 nodes", description: "Resets usage counters at the start of every billing month." },
      { slug: "ks-agent-11", label: "KS-AGENT-11 — Expansion Spotter", nodes: "15 nodes", description: "Flags existing accounts that look ready for an upsell or expansion conversation." },
    ],
  },
  {
    name: "Growth & Reactivation",
    items: [
      { slug: "ks-wf21", label: "KS-WF21 — Reactivation Campaign", nodes: "19 nodes", description: "Drafts win-back SMS scripts for lapsed clients — gated behind a hard compliance approval step, no exceptions." },
      { slug: "ks-wf19", label: "KS-WF19 — SAM.gov Watch", nodes: "13 nodes", description: "Watches federal contract notices for GovCon-adjacent opportunities worth flagging." },
    ],
  },
];

const heavensLanes: KonsierLane[] = [
  {
    name: "Credit Balance System",
    items: [
      { slug: "credit-initial", label: "Initial Assignment", nodes: "Automation", description: "Assigns a new member's starting credit balance the moment their membership tier is set." },
      { slug: "credit-tier1", label: "Tier 1 (1 Credit)", nodes: "Automation", description: "Decrements 1 credit per booking for Tier 1 services, blocks the booking and texts the member if their balance is insufficient." },
      { slug: "credit-tier2", label: "Tier 2 (2 Credits)", nodes: "Automation", description: "Same balance-check-and-decrement pattern, scoped to 2-credit services." },
      { slug: "credit-tier3", label: "Tier 3 (3 Credits)", nodes: "Automation", description: "Same pattern, scoped to 3-credit services." },
      { slug: "credit-tier4", label: "Tier 4 (4 Credits)", nodes: "Automation", description: "Same pattern, scoped to 4-credit services." },
      { slug: "credit-tier5", label: "Tier 5 (5 Credits)", nodes: "Automation", description: "Same pattern, scoped to the highest-tier 5-credit services." },
      { slug: "credit-reset", label: "Annual Reset (Anniversary)", nodes: "Automation", description: "Resets each member's credit balance automatically on their own membership anniversary date, not a single fixed date for everyone." },
    ],
  },
  {
    name: "Conflict-Check Automations",
    items: [
      { slug: "conflict-ascend", label: "Ascend (PEMF/EWOT Verify)", nodes: "Automation", description: "Checks real-time availability of every piece of shared equipment before confirming an Ascend combo-service booking." },
      { slug: "conflict-contrast", label: "Contrast Sessions (Sauna Verify)", nodes: "Automation", description: "Verifies sauna and cold-plunge availability together before confirming a Contrast Session booking, since the class blocks multiple pieces of equipment at once." },
      { slug: "conflict-transcend", label: "Transcend (Juvent/Hydrogen/Pulsetto Verify)", nodes: "Automation", description: "Same real-time multi-resource check for the Transcend combo protocol, which draws on three separate pieces of equipment simultaneously." },
    ],
  },
];

const konsierTools: KonsierItem[] = [
  { slug: "tool-apollo", label: "Apollo.io — Lead Gen Geography", nodes: "Tool", description: "The ICP/geography targeting configuration that sources the 5-vertical outbound list." },
  { slug: "tool-notion", label: "Notion — Konsier Database", nodes: "Tool", description: "The Notion databases behind the QA queues, founder briefs, and onboarding docs." },
  { slug: "tool-pipedrive", label: "Pipedrive — Pipeline Stages", nodes: "Tool", description: "The pipeline and stage structure every workflow above reads from and writes back to." },
];

const filters = [
  { label: "All", value: "all", icon: LayoutGrid },
  { label: "Konsier", value: "konsier", icon: Network },
  { label: "GHL", value: "ghl", icon: Building2 },
  { label: "n8n", value: "n8n", icon: Zap },
  { label: "AI", value: "ai", icon: Bot },
  { label: "Zapier", value: "zapier", icon: Repeat },
  { label: "Make.com", value: "make", icon: Settings },
];

const projects = [
  {
    title: "Konsier — AI Receptionist Agency System",
    icon: Network,
    tags: ["n8n", "Pipedrive", "Retell AI", "AI Agents", "Instantly", "HeyReach", "Notion", "Stripe"],
    categories: ["konsier", "n8n", "ai"],
    description: "A full AI-receptionist agency backend, built end to end: 30 production workflows across 8 functional lanes — lead capture, AI voice qualification, a sales closer-copilot suite, onboarding/billing, customer QA, and reactivation — running on 9 AI agents and 3 Retell voice agents against one Pipedrive CRM.",
    highlight: "30 workflows · 8 systems",
    status: "live" as const,
    image: ks("ks-wf6"),
    loomEmbed: "https://www.loom.com/embed/2c1c129b04364256a7b289c7f976bcbb",
    externalLink: null as string | null,
  },
  {
    title: "Heavens Wellness — GHL Booking & Membership System",
    icon: NirvanaIcon,
    tags: ["GoHighLevel", "Booking Automation", "Calendar Management", "REST API"],
    categories: ["ghl"],
    description: "Full GHL booking system for a wellness studio: 20+ service calendars each on a dedicated staff profile, a credit-based membership system across 5 tiers with automatic balance tracking, and conflict-check automation for combo equipment sessions — including a direct API-driven fix eliminating cross-calendar booking conflicts.",
    highlight: "20+ calendars automated",
    status: "live" as const,
    image: hw("overview"),
    loomEmbed: "https://www.loom.com/embed/da6a1092ecce4fab8e908aa3b5ab6a9d",
    externalLink: null as string | null,
  },
  {
    title: "AI Lead Gen System Phase 1 — RAG Pinecone Knowledge Base",
    icon: Database,
    tags: ["n8n", "Google Drive", "Pinecone", "OpenAI", "RAG"],
    categories: ["n8n", "ai"],
    description: "Fully automated RAG ingestion pipeline for Joey Elaty (Real Estate): Google Drive trigger → SOP auto-ingestion → text chunking → OpenAI embeddings → Pinecone vector store. Covers 4 companies with zero manual uploads — every new SOP document is auto-indexed.",
    highlight: "Automated RAG pipeline",
    status: "complete" as const,
    image: imgJoeyPhase1,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "AI Lead Gen System Phase 2 — Autonomous AI Agent",
    icon: Bot,
    tags: ["n8n", "LLM API", "Pinecone", "Google Sheets", "GHL CRM"],
    categories: ["n8n", "ai"],
    description: "Autonomous AI agent built on Phase 1 RAG knowledge base: the agent queries Pinecone for company context → reads live Google Sheets leads → generates personalized outreach → updates GHL CRM contacts via API. Zero human intervention — lead data flows through to CRM automatically.",
    highlight: "Zero-touch lead system",
    status: "complete" as const,
    image: imgJoeyPhase2,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "GHL Pinas — Complete CRM & AI Automation System",
    icon: Building2,
    tags: ["GoHighLevel", "n8n", "AI API", "Webhooks"],
    categories: ["ghl", "n8n", "ai"],
    description: "End-to-end GHL system with 5-stage sales pipeline, lead qualification quiz with automated scoring, lead nurture workflows, 3 membership products, and custom funnel landing page.",
    highlight: "100% automated pipeline",
    status: "live" as const,
    image: null as string | null,
    loomEmbed: "https://www.loom.com/embed/20af4ca4efb44248bdd88ad45953adbf",
    externalLink: null as string | null,
  },
  {
    title: "GHL Automation Workflow Suite",
    icon: Building2,
    tags: ["GoHighLevel", "Workflow Automation", "CRM", "Pipeline Management", "Tag-Based Triggers"],
    categories: ["ghl"],
    description: "Complete GHL automation suite: intelligent lead follow-up sequence, automated reply handler that stops follow-up on inbound replies, multi-stage pipeline management, and round-robin contact assignment.",
    highlight: "Full automation suite",
    status: "live" as const,
    image: null as string | null,
    loomEmbed: "https://www.loom.com/embed/f13ba5175d4e47e99131d5230729119b",
    externalLink: null as string | null,
  },
  {
    title: "Funnel Design & GHL Integration",
    icon: Workflow,
    tags: ["AI Agents", "Retell AI", "n8n", "GHL CRM", "Vercel"],
    categories: ["ghl", "ai"],
    description: "Complete AI-powered sales funnel with embedded lead forms, quiz, membership tiers, and a live AI voice agent (Maya) powered by Retell AI. Integrated with GHL via n8n — voice calls analyzed by AI, contacts auto-created with HOT/COLD tags.",
    highlight: "AI-assisted design",
    status: "live" as const,
    image: null as string | null,
    loomEmbed: "https://www.loom.com/embed/3db7327ad1f4425ea84c096e13f77e73",
    externalLink: "https://ghl-pinas-masterclass-git-main-vnapigkit-1222s-projects.vercel.app/",
  },
  {
    title: "Facebook AI Chat Agent",
    icon: Bot,
    tags: ["n8n", "Facebook Messenger", "AI"],
    categories: ["n8n", "ai"],
    description: "AI-powered chat agent integrated with Facebook Messenger that automatically handles business inquiries.",
    highlight: "Automated support",
    status: "complete" as const,
    image: imgFBAgent,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "RAG Supabase Pipeline",
    icon: Database,
    tags: ["n8n", "Supabase", "Vector DB", "RAG"],
    categories: ["n8n", "ai"],
    description: "Retrieval-Augmented Generation pipeline using n8n and Supabase as the vector database.",
    highlight: "Context-aware AI",
    status: "complete" as const,
    image: imgRAGSupabase,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "Gmail Attachment Processor",
    icon: Mail,
    tags: ["n8n", "Google Drive", "AI"],
    categories: ["n8n", "ai"],
    description: "AI-powered workflow that detects, classifies, and routes email attachments to correct Google Drive folders.",
    highlight: "Smart routing",
    status: "complete" as const,
    image: imgN8nGmail,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "Customer Orders Processing",
    icon: BarChart3,
    tags: ["n8n", "AI Agent", "Google Sheets"],
    categories: ["n8n", "ai"],
    description: "Automation that receives orders, generates AI-powered summaries, and delivers structured reports.",
    highlight: "AI summaries",
    status: "complete" as const,
    image: imgCustomerOrders,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "Gmail Attachment Intelligence Routing",
    icon: Mail,
    tags: ["Make.com", "Google Gemini AI", "Google Drive"],
    categories: ["make", "ai"],
    description: "Make.com workflow using Google Gemini AI to intelligently classify and route Gmail attachments.",
    highlight: "AI classification",
    status: "complete" as const,
    image: imgGmailRouting,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "Automated Financial Export Pipeline",
    icon: BarChart3,
    tags: ["Make.com", "Xero", "Google Sheets", "Asana"],
    categories: ["make"],
    description: "Make.com scenario that extracts financial data from Xero and exports to Google Sheets and Asana.",
    highlight: "Scheduled exports",
    status: "complete" as const,
    image: imgFinancialExport,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
  {
    title: "AI Content Repurposing",
    icon: FileText,
    tags: ["Zapier", "AI", "Multi-platform"],
    categories: ["zapier", "ai"],
    description: "Zapier workflow that converts single content pieces into multiple formats using AI.",
    highlight: "Multi-format output",
    status: "complete" as const,
    image: imgAIContent,
    loomEmbed: null as string | null,
    externalLink: null as string | null,
  },
];

const CARDS_PER_PAGE = 2;

// 3D cube turn between pages of projects. Each page is one face of a cube whose
// pivot sits half a page-width behind the screen (transformOrigin z in the page
// style). Going forward the current face turns away to the left while the next
// face swings in from the right; going back is the mirror image. A sideways swipe
// (x) is layered on the turn so the pages visibly sweep left on next and right on prev.
// Glossy 3D orb look for the carousel arrows: lit from the top-left, bevelled edge, neon glow, dark rim.
const orbStyle: React.CSSProperties = {
  background: "radial-gradient(circle at 32% 24%, #8ff6ff 0%, #19c3e6 34%, #0a6a8c 70%, #04384f 100%)",
  border: "2px solid rgba(255,255,255,0.35)",
  boxShadow:
    "inset 0 -7px 12px rgba(0,25,45,0.55), inset 0 3px 6px rgba(255,255,255,0.45), 0 10px 22px rgba(0,0,0,0.65), 0 0 26px rgba(0,240,255,0.65), 0 0 0 4px rgba(4,12,24,0.55)",
};

const CUBE_EASE = [0.65, 0, 0.35, 1] as const;
const SWIPE = "28%";
const cubeVariants = {
  enter: (dir: number) => ({ rotateY: dir > 0 ? 90 : -90, x: dir > 0 ? SWIPE : `-${SWIPE}`, opacity: 0.35, filter: "brightness(0.45)" }),
  center: {
    rotateY: 0,
    x: 0,
    opacity: 1,
    filter: "brightness(1)",
    transition: { duration: 0.75, ease: CUBE_EASE },
  },
  exit: (dir: number) => ({
    rotateY: dir > 0 ? -90 : 90,
    x: dir > 0 ? `-${SWIPE}` : SWIPE,
    opacity: 0.35,
    filter: "brightness(0.45)",
    transition: { duration: 0.75, ease: CUBE_EASE },
  }),
};
// Reduced motion: plain cross-fade, no rotation.
const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const Lightbox = ({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm pointer-events-auto"
      onClick={onClose}
      style={{ pointerEvents: "auto" }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative max-w-5xl w-full min-h-[50vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/80 hover:text-white transition-colors flex items-center gap-1 text-sm z-10"
        >
          <X size={18} /> Close
        </button>
        <img src={src} alt={alt} className="max-w-full max-h-[80vh] w-auto h-auto rounded-2xl shadow-2xl border border-white/10" />
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [systemDialogOpen, setSystemDialogOpen] = useState(false);
  const [heavensDialogOpen, setHeavensDialogOpen] = useState(false);
  const { ref } = useInView({ threshold: 0.05, triggerOnce: true });
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageW, setStageW] = useState(1000);

  // Cube pivot depth = half the width of the card area, so the faces meet at the edges.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageW(el.offsetWidth || 1000);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const filtered = activeFilter === "all"
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  const totalPages = Math.ceil(filtered.length / CARDS_PER_PAGE);
  const visibleCards = filtered.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE);

  // Reset to first page when filter changes
  useEffect(() => {
    setPage(0);
    setDir(1);
  }, [activeFilter]);

  const goNext = () => {
    if (page < totalPages - 1) { setDir(1); setPage(p => p + 1); }
  };
  const goPrev = () => {
    if (page > 0) { setDir(-1); setPage(p => p - 1); }
  };
  const goToPage = (i: number) => {
    setDir(i > page ? 1 : -1);
    setPage(i);
  };

  return (
    <>
      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}

      <Dialog
        open={systemDialogOpen}
        onOpenChange={(next) => {
          // The lightbox renders as a sibling of the dialog, so Radix's own
          // outside-click detection sees every click on it (including its Close
          // button) as "outside" and tries to close the dialog underneath on the
          // very first click. Only state is guarded here — nothing about how the
          // lightbox itself renders changes, so this can't reintroduce the
          // "dialog won't open" regression from the DialogContent restructuring.
          if (!next && lightbox) return;
          setSystemDialogOpen(next);
        }}
      >
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Konsier — Full System Breakdown</DialogTitle>
            <DialogDescription>
              30 workflows across 8 functional lanes, in the order a lead actually moves through them. Click any screenshot to zoom.
            </DialogDescription>
          </DialogHeader>

          <Accordion type="single" collapsible defaultValue="lane-0" className="w-full">
            {konsierLanes.map((lane, i) => (
              <AccordionItem key={lane.name} value={`lane-${i}`}>
                <AccordionTrigger className="text-sm">
                  <span className="flex items-center gap-2">
                    <span className="text-xs font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                    {lane.name}
                    <span className="text-xs text-muted-foreground font-normal">({lane.items.length})</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {lane.items.map((item) => (
                      <button
                        key={item.slug}
                        onClick={() => setLightbox({ src: ks(item.slug), alt: item.label })}
                        className="group text-left rounded-lg border border-border overflow-hidden hover:border-primary/60 transition-colors cursor-zoom-in"
                      >
                        <div className="relative overflow-hidden bg-secondary/40">
                          <img
                            src={ks(item.slug)}
                            alt={item.label}
                            loading="lazy"
                            className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-2.5">
                          <p className="text-xs font-medium text-foreground leading-snug">{item.label}</p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">{item.nodes}</p>
                          <p className="text-[11px] text-muted-foreground/80 mt-1.5 leading-snug">{item.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}

            <AccordionItem value="tools">
              <AccordionTrigger className="text-sm">
                <span className="flex items-center gap-2">
                  <Settings size={13} className="text-primary" />
                  Supporting Tools
                  <span className="text-xs text-muted-foreground font-normal">({konsierTools.length})</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {konsierTools.map((item) => (
                    <button
                      key={item.slug}
                      onClick={() => setLightbox({ src: ks(item.slug), alt: item.label })}
                      className="group text-left rounded-lg border border-border overflow-hidden hover:border-primary/60 transition-colors cursor-zoom-in"
                    >
                      <div className="relative overflow-hidden bg-secondary/40">
                        <img
                          src={ks(item.slug)}
                          alt={item.label}
                          loading="lazy"
                          className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="text-xs font-medium text-foreground leading-snug">{item.label}</p>
                        <p className="text-[11px] text-muted-foreground/80 mt-1.5 leading-snug">{item.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </DialogContent>
      </Dialog>

      <Dialog
        open={heavensDialogOpen}
        onOpenChange={(next) => {
          // Same lightbox-as-sibling guard as the Konsier dialog above.
          if (!next && lightbox) return;
          setHeavensDialogOpen(next);
        }}
      >
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Heavens Wellness — Full System Breakdown</DialogTitle>
            <DialogDescription>
              The credit-balance tier system and the combo-service conflict-check automations. Click any screenshot to zoom.
            </DialogDescription>
          </DialogHeader>

          <Accordion type="single" collapsible defaultValue="hw-lane-0" className="w-full">
            {heavensLanes.map((lane, i) => (
              <AccordionItem key={lane.name} value={`hw-lane-${i}`}>
                <AccordionTrigger className="text-sm">
                  <span className="flex items-center gap-2">
                    <span className="text-xs font-mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                    {lane.name}
                    <span className="text-xs text-muted-foreground font-normal">({lane.items.length})</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {lane.items.map((item) => (
                      <button
                        key={item.slug}
                        onClick={() => setLightbox({ src: hw(item.slug), alt: item.label })}
                        className="group text-left rounded-lg border border-border overflow-hidden hover:border-primary/60 transition-colors cursor-zoom-in"
                      >
                        <div className="relative overflow-hidden bg-secondary/40">
                          <img
                            src={hw(item.slug)}
                            alt={item.label}
                            loading="lazy"
                            className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-2.5">
                          <p className="text-xs font-medium text-foreground leading-snug">{item.label}</p>
                          <p className="text-[11px] text-muted-foreground/80 mt-1.5 leading-snug">{item.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </DialogContent>
      </Dialog>

      <section id="projects" className="section-padding relative overflow-hidden" ref={ref}>
        {/* Cyberpunk workstation — full-section background */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img
            src={cyberpunkWorkstation}
            alt="" aria-hidden="true"
            className="absolute w-full h-full"
            style={{ objectFit: "cover", objectPosition: "center top", opacity: 1 }}
          />
          {/* Dark overlay so cards stay readable — heavy center fade */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse 80% 70% at 50% 50%, hsl(222 47% 4% / 0.82) 30%, hsl(222 47% 4% / 0.65) 60%, hsl(222 47% 4% / 0.45) 100%)",
          }} />
          <div className="absolute inset-x-0 top-0" style={{
            height: "20%",
            background: "linear-gradient(to bottom, hsl(222 47% 4%), transparent)",
          }} />
          <div className="absolute inset-x-0 bottom-0" style={{
            height: "20%",
            background: "linear-gradient(to top, hsl(222 47% 4%), transparent)",
          }} />
          <div className="absolute inset-y-0 left-0" style={{
            width: "12%",
            background: "linear-gradient(to right, hsl(222 47% 4%), transparent)",
          }} />
          <div className="absolute inset-y-0 right-0" style={{
            width: "12%",
            background: "linear-gradient(to left, hsl(222 47% 4%), transparent)",
          }} />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">

          {/* Header */}
          <SectionTitle eyebrow="What I've Built" title="Featured Projects" subtitle="Real working systems — every project here is live, tested, and production-ready." />

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {filters.map((f) => (
              <motion.button
                key={f.value}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(f.value)}
                className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === f.value
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground bg-secondary"
                }`}
              >
                {activeFilter === f.value && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <f.icon size={14} />
                  {f.label}
                </span>
              </motion.button>
            ))}
          </div>

          {/* ── CAROUSEL ── */}
          <div className="relative px-16 md:px-20">

            {/* Prev arrow: glossy 3D orb that sits on top of the cards, always visible */}
            <motion.button
              whileHover={page === 0 ? undefined : { scale: 1.14, y: "-54%" }}
              whileTap={page === 0 ? undefined : { scale: 0.92 }}
              onClick={goPrev}
              style={{ ...orbStyle, position: "absolute", y: "-50%", opacity: page === 0 ? 0.5 : 1 }}
              disabled={page === 0}
              aria-label="Previous projects"
              className={`left-1 md:left-2 top-[130px] z-30 w-14 h-14 rounded-full flex items-center justify-center ${
                page === 0 ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <span aria-hidden="true" className="absolute top-[5px] left-[9px] right-[9px] h-[18px] rounded-full pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.7), rgba(255,255,255,0))" }} />
              <ChevronLeft size={28} strokeWidth={3.2} className="relative text-white" style={{ filter: "drop-shadow(0 2px 3px rgba(0,40,60,0.8))" }} />
            </motion.button>

            {/* Next arrow: glossy 3D orb that sits on top of the cards, always visible */}
            <motion.button
              whileHover={page >= totalPages - 1 ? undefined : { scale: 1.14, y: "-54%" }}
              whileTap={page >= totalPages - 1 ? undefined : { scale: 0.92 }}
              onClick={goNext}
              style={{ ...orbStyle, position: "absolute", y: "-50%", opacity: page >= totalPages - 1 ? 0.5 : 1 }}
              disabled={page >= totalPages - 1}
              aria-label="Next projects"
              className={`right-1 md:right-2 top-[130px] z-30 w-14 h-14 rounded-full flex items-center justify-center ${
                page >= totalPages - 1 ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              <span aria-hidden="true" className="absolute top-[5px] left-[9px] right-[9px] h-[18px] rounded-full pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.7), rgba(255,255,255,0))" }} />
              <ChevronRight size={28} strokeWidth={3.2} className="relative text-white" style={{ filter: "drop-shadow(0 2px 3px rgba(0,40,60,0.8))" }} />
            </motion.button>

            {/* Cube card area — drag/swipe enabled. perspective gives the 3D depth;
                overflow stays visible so the turning faces are not clipped. */}
            <motion.div
              ref={stageRef}
              className="relative cursor-grab active:cursor-grabbing"
              style={{ perspective: 1800 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={(_e, info) => {
                if (info.offset.x < -50) goNext();
                else if (info.offset.x > 50) goPrev();
              }}
            >
              <AnimatePresence custom={dir} mode="popLayout" initial={false}>
                <motion.div
                  key={`${activeFilter}-${page}`}
                  custom={dir}
                  variants={reduceMotion ? fadeVariants : cubeVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={reduceMotion ? undefined : { transformOrigin: `50% 50% ${-stageW / 2}px`, backfaceVisibility: "hidden" }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {visibleCards.map((project) => {
                    const isKonsierSystem = project.title === "Konsier — AI Receptionist Agency System";
                    const isHeavensSystem = project.title === "Heavens Wellness — GHL Booking & Membership System";
                    const isGallerySystem = isKonsierSystem || isHeavensSystem;
                    const openGalleryDialog = () => isKonsierSystem ? setSystemDialogOpen(true) : setHeavensDialogOpen(true);
                    return (
                    <motion.div
                      key={project.title}
                      whileHover={{ y: -6, boxShadow: "0 16px 40px -12px hsl(var(--primary) / 0.18)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className={`group rounded-2xl glass-card relative overflow-hidden ${isGallerySystem ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" : ""}`}
                      {...(isGallerySystem ? {
                        role: "button",
                        tabIndex: 0,
                        "aria-label": `Open ${project.title} full system breakdown`,
                        onClick: openGalleryDialog,
                        onKeyDown: (e: React.KeyboardEvent) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openGalleryDialog();
                          }
                        },
                      } : {})}
                    >
                      {/* Loom embed */}
                      {project.loomEmbed && (
                        <div className="border-b border-border">
                          <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                            <iframe
                              src={project.loomEmbed}
                              frameBorder="0"
                              allowFullScreen
                              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Screenshot image with zoom */}
                      {project.image && (
                        <div
                          className="border-b border-border overflow-hidden relative cursor-zoom-in"
                          onClick={(e) => {
                            if (isGallerySystem) {
                              e.stopPropagation();
                              openGalleryDialog();
                            } else {
                              setLightbox({ src: project.image as string, alt: project.title });
                            }
                          }}
                        >
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
                          </div>
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          {isHeavensSystem ? (
                            <div className="w-14 h-14 flex items-center justify-center">
                              <project.icon size={56} />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                              <project.icon size={18} className="text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                              {project.highlight}
                            </span>
                            <motion.span
                              animate={project.status === "live" ? { scale: [1, 1.15, 1] } : {}}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              {project.status === "live" ? (
                                <Circle size={8} className="fill-primary text-primary" />
                              ) : (
                                <CheckCircle size={12} className="text-muted-foreground" />
                              )}
                            </motion.span>
                          </div>
                        </div>

                        <h3 className="text-base font-semibold text-foreground mb-2">{project.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>

                        {project.externalLink && (
                          <a
                            href={project.externalLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mb-4 text-sm font-medium text-primary hover:underline"
                          >
                            <ExternalLink size={14} />
                            View Live
                            <ArrowUpRight size={12} />
                          </a>
                        )}

                        {isGallerySystem && (
                          <button
                            onClick={(e) => { e.stopPropagation(); openGalleryDialog(); }}
                            className="inline-flex items-center gap-2 mb-4 text-sm font-medium text-primary hover:underline"
                          >
                            <Layers size={14} />
                            View Full System Breakdown
                            <ArrowUpRight size={12} />
                          </button>
                        )}

                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span key={tag} className="text-xs font-medium text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );})}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Dot indicators + page counter */}
            {totalPages > 1 && (
              <div className="flex flex-col items-center gap-3 mt-8">
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goToPage(i)}
                      className={`transition-all duration-300 rounded-full ${
                        i === page
                          ? "w-6 h-2 bg-primary"
                          : "w-2 h-2 bg-border hover:bg-primary/50"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-muted-foreground text-xs font-mono">
                  {page + 1} / {totalPages} — {filtered.length} projects
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
