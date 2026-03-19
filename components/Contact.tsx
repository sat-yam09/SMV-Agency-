'use client';

import { motion } from 'motion/react';
import { useRef, useState } from 'react';

export default function Contact() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = buttonRef.current!.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.5, y: y * 0.5 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <section id="contact" className="relative min-h-screen bg-black flex flex-col justify-between overflow-hidden">
      <div className="flex-1 flex flex-col justify-center items-center px-4 text-center">
        <h2 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-12">
          [ Let&apos;s Talk ]
        </h2>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-[10vw] leading-[0.85] font-display font-bold uppercase tracking-tighter mb-12"
        >
          Start a<br /> Project
        </motion.h1>

        <motion.button
          ref={buttonRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{ x: position.x, y: position.y }}
          transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
          className="relative w-40 h-40 rounded-full bg-white text-black flex items-center justify-center text-lg font-mono uppercase tracking-widest hover-target"
        >
          <span className="relative z-10">Get in Touch</span>
          <div className="absolute inset-0 bg-gray-200 rounded-full scale-0 transition-transform duration-300 hover:scale-100 z-0" />
        </motion.button>
      </div>

      <footer className="w-full py-8 px-4 md:px-12 lg:px-24 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-mono uppercase tracking-widest text-gray-400">
        <div>&copy; {new Date().getFullYear()} SMV Agency</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        <div>Awwwards Nominee</div>
      </footer>
    </section>
  );
}
