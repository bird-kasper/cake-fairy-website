"use client";

import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

interface FooterColumn {
  heading: string;
  links: { text: string; url: string }[];
}

interface FooterWithMinimalOutlineProps {
  brandName?: string;
  columns?: FooterColumn[];
  copyright?: string;
  className?: string;
}

const defaultColumns: FooterColumn[] = [
  { heading: "Product", links: [{ text: "AI Assistant", url: "#" }, { text: "Automation", url: "#" }] },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function FooterWithMinimalOutline({
  brandName = "Cake Fairy",
  columns = defaultColumns,
  copyright = "© 2026 Cake Fairy",
  className,
}: FooterWithMinimalOutlineProps) {
  return (
    <footer className={cn("relative w-full overflow-hidden bg-ink-2 px-5 py-20 sm:px-10", className)}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 text-sm text-cream/70 lg:flex-row"
      >
        <motion.div variants={itemVariants} className="max-w-xs">
          <a className="relative z-20 flex items-center gap-3" href="#">
            <img src="assets/images/logo/logo.webp" alt="" className="h-10 w-10 rounded-full object-cover" />
            <span className="font-display text-2xl font-medium text-cream">{brandName}</span>
          </a>
          <p className="mt-5 leading-relaxed">Handcrafted cakes and a little fairy magic, baked fresh to order in Bulawayo &amp; Harare.</p>
        </motion.div>

        <div className="grid w-full grid-cols-2 items-start gap-10 sm:grid-cols-4 lg:w-auto lg:gap-16">
          {columns.map((col) => (
            <motion.div key={col.heading} variants={itemVariants} className="flex w-full flex-col space-y-4">
              <p className="font-ui text-xs font-semibold text-gold-soft">{col.heading}</p>
              <ul className="list-none space-y-0 text-cream/70">
                {col.links.map((link) => (
                  <li key={link.text}>
                    <a className="inline-flex min-h-11 items-center transition-colors hover:text-pink-soft" href={link.url}>{link.text}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        aria-hidden
        className="font-display mt-20 select-none whitespace-nowrap text-center font-bold leading-none text-transparent [--stroke:var(--color-gold-stroke)]"
        style={{ fontSize: "clamp(3rem, 14.5vw, 14rem)", WebkitTextStroke: "1.5px var(--stroke)" }}
      >
        {brandName}
      </motion.p>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
        <p className="text-sm text-cream/70">{copyright}.</p>
        <img src="assets/images/zela-badge.webp" alt="Built by Zela" width={720} height={240} loading="lazy" className="h-14 w-auto sm:h-16" />
      </div>
    </footer>
  );
}

export { FooterWithMinimalOutline };
