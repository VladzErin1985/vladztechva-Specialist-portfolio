import { motion } from "framer-motion";
import { Linkedin, Mail, ExternalLink, Heart, Code2 } from "lucide-react";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com/in/vladimir-napigkit-82589074", label: "LinkedIn" },
  { icon: Mail, href: "mailto:vladimirnapigkit@gmail.com", label: "Email" },
  { icon: ExternalLink, href: "#projects", label: "Portfolio" },
];

const Footer = () => (
  <footer className="relative py-10 px-6 bg-background" style={{ borderTop: "1px solid hsl(191 100% 50% / 0.3)", boxShadow: "0 -1px 28px hsl(191 100% 50% / 0.12)" }}>
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(50% 120% at 85% 100%, hsl(262 80% 45% / 0.2), transparent 70%), radial-gradient(40% 100% at 10% 100%, hsl(191 100% 42% / 0.1), transparent 70%)" }} />
    <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #00e5ff, #8b5cf6)", boxShadow: "0 0 14px hsl(191 100% 50% / 0.4)" }}>
          <span className="text-background font-extrabold text-xs">V</span>
        </div>
        <span className="text-foreground font-bold text-base tracking-tight">Vladimir</span>
      </div>

      <div className="flex items-center gap-6">
        {footerLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="relative text-muted-foreground hover:text-primary transition-colors text-xs font-medium group"
          >
            {link.label}
            <span className="absolute -bottom-0.5 left-0 w-full h-px bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {socialLinks.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            whileHover={{ y: -3, scale: 1.1 }}
            transition={{ type: "spring" }}
            aria-label={link.label}
            className="w-10 h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-primary transition-colors"
            style={{ background: "hsl(222 47% 9%)", border: "1px solid hsl(191 100% 50% / 0.25)" }}
          >
            <link.icon size={16} />
          </motion.a>
        ))}
      </div>
    </div>

    <div className="relative max-w-7xl mx-auto mt-6 pt-6 border-t border-primary/15 flex flex-col sm:flex-row items-center justify-between gap-2">
      <p className="text-muted-foreground text-xs flex items-center gap-1">
        © {new Date().getFullYear()} Vladimir Napigkit. Made with
        <motion.span
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: 2 }}
          className="inline-flex"
        >
          <Heart size={12} className="text-destructive fill-destructive" />
        </motion.span>
        and AI.
      </p>
      <p className="text-muted-foreground text-xs flex items-center gap-1">
        <Code2 size={12} />
        Built with React & Tailwind
      </p>
    </div>
  </footer>
);

export default Footer;
