"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    id: "01",
    title: "Data Input",
    description:
      "Warehouse, vehicle, and route signals enter one unified stream built for realtime decisioning.",
  },
  {
    id: "02",
    title: "AI Processing",
    description:
      "Models interpret trailer state, lane volatility, and dock events to surface the next best action.",
  },
  {
    id: "03",
    title: "Fleet Optimization",
    description:
      "Dispatch guidance continuously rebalances resources, reducing dead miles and manual intervention.",
  },
  {
    id: "04",
    title: "Global Delivery",
    description:
      "Operators gain a single, global view of freight movement from local yards to international corridors.",
  },
];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const sectionY = useTransform(scrollYProgress, [0, 1], [40, -24]);
  const sectionOpacity = useTransform(scrollYProgress, [0.1, 0.28, 0.9], [0, 1, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505] px-5 py-24 md:px-8 md:py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(102,255,163,0.08),transparent_24%),linear-gradient(180deg,rgba(5,5,5,0.12),rgba(5,5,5,0.88))]" />

      <motion.div
        style={{ y: sectionY, opacity: sectionOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-14"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] uppercase tracking-[0.42em] text-[#7dffb0]"
          >
            How It Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.82, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-balance text-4xl font-semibold leading-[0.95] text-white md:text-6xl"
          >
            One continuous AI logistics system from intake to delivery.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.82, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-sm leading-7 text-white/60 md:text-base"
          >
            Each layer is designed to feel invisible to the operator while orchestrating thousands
            of logistics decisions in the background.
          </motion.p>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.article
              key={step.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-[#66ffa3]/25 hover:bg-[#66ffa3]/[0.04]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.34em] text-white/38">
                  Step {step.id}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#66ffa3] shadow-[0_0_18px_rgba(102,255,163,0.55)]" />
              </div>
              <h3 className="mt-10 text-2xl font-medium text-white transition-colors duration-300 group-hover:text-[#a6ffcb]">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/56">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
