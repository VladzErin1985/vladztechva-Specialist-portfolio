import { motion } from "framer-motion";

// Neon section heading: short cyan to violet rule, large title, one-line subtitle, left aligned.
const SectionTitle = ({ title, subtitle, id, eyebrow }: { title: string; subtitle?: string; id?: string; eyebrow?: string }) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="mb-10"
  >
    <span
      aria-hidden="true"
      className="block h-[3px] w-14 rounded-full mb-5"
      style={{ background: "linear-gradient(90deg, #00f0ff, #8b5cf6)", boxShadow: "0 0 14px hsl(191 100% 50% / 0.6)" }}
    />
    {eyebrow && <p className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-2">{eyebrow}</p>}
    <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{title}</h2>
    {subtitle && <p className="text-foreground/75 text-base mt-2">{subtitle}</p>}
  </motion.div>
);

export default SectionTitle;
