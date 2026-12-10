import Waves from "@/components/Waves";
import { motion } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";

// "Let's Automate Your Business" band, shown above the footer like the Neon mockup.
const CtaBand = () => (
  <section className="relative px-6 md:px-12 lg:px-16 py-8">
      <Waves className="bottom-0" height={200} id="wvc" />
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl px-8 py-7"
      style={{
        border: "1px solid hsl(191 100% 50% / 0.4)",
        background: "linear-gradient(120deg, hsl(191 100% 50% / 0.08), hsl(262 80% 60% / 0.12))",
        boxShadow: "0 0 36px hsl(191 100% 50% / 0.15), inset 0 0 30px hsl(262 80% 60% / 0.08)",
      }}
    >
      <div className="flex items-center gap-5">
        <Rocket size={44} strokeWidth={1.4} style={{ color: "#a78bfa" }} className="shrink-0" />
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Let's Automate Your Business</h2>
          <p className="text-foreground/75 mt-1">Explore my portfolio or get in touch for a custom AI automation solution.</p>
        </div>
      </div>
      <motion.a
        href="#contact"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold shrink-0"
        style={{ background: "linear-gradient(90deg, #00e5ff 0%, #6d7bff 100%)", color: "hsl(222 47% 4%)", boxShadow: "0 0 28px hsl(191 100% 50% / 0.45)" }}
      >
        Contact Me <ArrowRight size={18} />
      </motion.a>
    </motion.div>
  </section>
);

export default CtaBand;
