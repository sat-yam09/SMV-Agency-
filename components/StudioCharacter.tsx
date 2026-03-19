'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

const orbitDots = [
  { position: { top: '10%', left: '14%' }, delay: 0 },
  { position: { top: '24%', right: '6%' }, delay: 0.8 },
  { position: { bottom: '20%', left: '8%' }, delay: 1.4 },
];

export default function StudioCharacter() {
  const leftPupilRef = useRef<HTMLDivElement>(null);
  const rightPupilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');

    if (!mediaQuery.matches) {
      return;
    }

    const resetPupil = (pupil: HTMLDivElement) => {
      pupil.style.transform = 'translate(0px, 0px)';
    };

    const movePupil = (event: MouseEvent, pupil: HTMLDivElement) => {
      const socket = pupil.parentElement;
      if (!socket) return;

      const rect = socket.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const angle = Math.atan2(event.clientY - centerY, event.clientX - centerX);
      const distance = Math.min(
        Math.hypot(event.clientX - centerX, event.clientY - centerY) / 26,
        7
      );

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      pupil.style.transform = `translate(${x}px, ${y}px)`;
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (leftPupilRef.current) {
        movePupil(event, leftPupilRef.current);
      }

      if (rightPupilRef.current) {
        movePupil(event, rightPupilRef.current);
      }
    };

    const handleMouseLeave = () => {
      if (leftPupilRef.current) {
        resetPupil(leftPupilRef.current);
      }

      if (rightPupilRef.current) {
        resetPupil(rightPupilRef.current);
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      if (event.relatedTarget === null) {
        handleMouseLeave();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('blur', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('blur', handleMouseLeave);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.35 }}
      className="relative mx-auto aspect-[4/5] w-[min(82vw,22rem)] md:w-[26rem] lg:w-[30rem]"
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_58%)] blur-3xl" />
      <div className="absolute inset-x-[12%] bottom-[8%] h-[18%] rounded-full bg-white/10 blur-3xl" />

      <motion.div
        className="absolute inset-[7%] rounded-[3rem] border border-white/10 bg-zinc-950/80"
        animate={{ rotate: [0, 2, 0, -2, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute inset-0"
        animate={{ y: [0, -10, 0], rotate: [0, -1.5, 0, 1.5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          className="absolute left-1/2 top-[6%] h-[18%] w-[78%] -translate-x-1/2 rounded-full border border-white/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />

        {orbitDots.map((dot) => (
          <motion.div
            key={dot.delay}
            className="absolute h-3 w-3 rounded-full bg-white/70 shadow-[0_0_24px_rgba(255,255,255,0.45)]"
            style={dot.position}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: dot.delay, ease: 'easeInOut' }}
          />
        ))}

        <div className="absolute bottom-[8%] left-1/2 h-[34%] w-[82%] -translate-x-1/2 rounded-[3rem] bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-800 shadow-[0_30px_80px_rgba(0,0,0,0.45)]" />
        <div className="absolute bottom-[12%] left-1/2 h-[26%] w-[64%] -translate-x-1/2 rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-zinc-900/60 to-black/40" />
        <div className="absolute bottom-[32%] left-1/2 h-[11%] w-[18%] -translate-x-1/2 rounded-[1.5rem] bg-gradient-to-b from-zinc-300 to-zinc-700 shadow-[0_10px_30px_rgba(0,0,0,0.35)]" />

        <div className="absolute bottom-[35%] left-1/2 h-[42%] w-[54%] -translate-x-1/2 rounded-[2.8rem] border border-white/15 bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-700 shadow-[0_25px_60px_rgba(0,0,0,0.45)]">
          <div className="absolute inset-x-[12%] top-[10%] h-[18%] rounded-full bg-white/45 blur-xl" />
          <div className="absolute inset-x-[13%] top-[20%] rounded-[2rem] border border-white/10 bg-gradient-to-b from-black to-zinc-900 px-[12%] py-[14%] shadow-[inset_0_0_30px_rgba(255,255,255,0.08)]">
            <div className="flex items-center justify-between gap-4">
              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-zinc-950 shadow-[inset_0_0_20px_rgba(255,255,255,0.06)]">
                <div
                  ref={leftPupilRef}
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-b from-white to-cyan-200 shadow-[0_0_18px_rgba(255,255,255,0.4)] transition-transform duration-75 ease-out"
                >
                  <div className="h-2 w-2 rounded-full bg-zinc-950" />
                </div>
              </div>
              <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-zinc-950 shadow-[inset_0_0_20px_rgba(255,255,255,0.06)]">
                <div
                  ref={rightPupilRef}
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-b from-white to-cyan-200 shadow-[0_0_18px_rgba(255,255,255,0.4)] transition-transform duration-75 ease-out"
                >
                  <div className="h-2 w-2 rounded-full bg-zinc-950" />
                </div>
              </div>
            </div>
            <div className="mt-4 h-px bg-gradient-to-r from-transparent via-cyan-200/55 to-transparent" />
          </div>
          <div className="absolute left-[8%] top-[28%] h-[18%] w-[12%] rounded-full bg-gradient-to-b from-zinc-300 to-zinc-700" />
          <div className="absolute right-[8%] top-[28%] h-[18%] w-[12%] rounded-full bg-gradient-to-b from-zinc-300 to-zinc-700" />
          <div className="absolute inset-x-[28%] bottom-[15%] h-[10%] rounded-full bg-gradient-to-r from-zinc-500 via-white/80 to-zinc-500 opacity-70" />
        </div>
      </motion.div>
    </motion.div>
  );
}
