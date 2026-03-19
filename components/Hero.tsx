'use client';

import Link from 'next/link';
import { motion, Variants } from 'motion/react';
import StudioCharacter from './StudioCharacter';

export default function Hero() {
  const textVariants: Variants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] as const },
    },
  };

  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-black py-24 text-white md:py-0">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl md:h-[38rem] md:w-[38rem]" />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-between gap-14 px-4 pt-20 md:flex-row md:gap-10 md:px-12 lg:px-24">
        <div className="flex max-w-3xl flex-col items-center text-center md:items-start md:text-left">
          <div className="mb-4 overflow-hidden">
            <motion.p
              custom={1}
              initial="hidden"
              animate="visible"
              variants={textVariants}
              className="text-sm font-mono uppercase tracking-widest text-gray-400 md:text-base"
            >
              Digital Excellence
            </motion.p>
          </div>

          <div className="mb-8 overflow-hidden">
            <motion.h1
              custom={0}
              initial="hidden"
              animate="visible"
              variants={textVariants}
              className="text-[18vw] font-display font-bold uppercase leading-[0.85] tracking-tighter sm:text-[15vw] md:text-[8vw]"
            >
              SMV <br className="hidden md:block" /> Agency
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.div
              custom={2}
              initial="hidden"
              animate="visible"
              variants={textVariants}
              className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row"
            >
              <Link
                href="/gallery"
                className="inline-flex items-center justify-center bg-white px-8 py-4 font-mono text-sm uppercase tracking-widest text-black transition-colors hover:bg-gray-200"
              >
                Our Work
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center border border-white/20 px-8 py-4 font-mono text-sm uppercase tracking-widest transition-colors hover:bg-white/10"
              >
                Contact
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="w-full max-w-[30rem] md:max-w-none">
          <StudioCharacter />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-10"
      >
        <span className="font-mono text-xs uppercase tracking-widest">Scroll</span>
        <div className="h-12 w-[1px] overflow-hidden bg-white/30">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="h-full w-full bg-white"
          />
        </div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute bottom-10 right-10 hidden h-24 w-24 lg:block lg:h-32 lg:w-32"
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full fill-white">
          <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
          <text className="text-[10px] font-mono uppercase tracking-widest">
            <textPath href="#circlePath" startOffset="0%">
              Scroll to explore // Digital Excellence //
            </textPath>
          </text>
        </svg>
      </motion.div>
    </section>
  );
}
