import { motion, useReducedMotion } from "framer-motion";
import { portfolioConfig } from "@/config";

const motes = [
  [66, 19], [83, 15], [91, 30], [75, 39], [87, 51], [70, 62],
  [91, 68], [79, 26], [56, 24], [94, 18], [79, 56], [64, 76],
  [82, 72], [91, 42], [69, 51],
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="hero-surface relative flex flex-col justify-center px-6 pb-10 pt-24 md:px-12 lg:min-h-[100svh] lg:pb-0 lg:pt-20">
      <div aria-hidden="true" className="hero-atmosphere">
        {motes.map(([x, y], index) => (
          <span
            key={x + ":" + y}
            className="hero-mote"
            style={{ left: x + "%", top: y + "%", animationDelay: -index * 1.7 + "s" }}
          />
        ))}
      </div>

      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col"
      >
        <motion.p 
          variants={itemVariants}
          className="font-sans text-white/40 tracking-[0.3em] uppercase text-xs md:text-sm mb-4 md:mb-6 ml-2"
        >
          Scene 01 &mdash; Introduction
        </motion.p>
        
        <div className="grid grid-cols-1 flex-1 lg:min-h-96 lg:grid-cols-3">
          <motion.div variants={itemVariants} className="intro-content lg:col-span-2">
            <motion.h1 
              variants={itemVariants}
              className="text-[clamp(2.75rem,12vw,4.5rem)] md:text-[8vw] leading-[0.85] font-serif uppercase tracking-tighter"
            >
              {portfolioConfig.name.split(' ')[0]}
              <br />
              <span className="text-accent italic">{portfolioConfig.name.split(' ')[1]}.</span>
            </motion.h1>

            <div className="mt-6 md:mt-10 lg:mt-20">
              <p className="font-sans text-base lg:text-xl leading-relaxed text-white/70 max-w-xl">
                {portfolioConfig.bio}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-6 flex justify-end lg:mt-8">
          <div className="font-sans text-xs uppercase tracking-widest text-white/40 text-right flex flex-col items-end gap-2">
            <span>Scroll to view</span>
            <div className="w-[1px] h-6 lg:h-12 bg-white/20 overflow-hidden">
              <div aria-hidden="true" className="hero-scroll-line h-full w-full bg-white" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
