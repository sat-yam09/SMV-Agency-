'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const textOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0.1, 1]);
  const yOffset = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative min-h-screen bg-black py-32 px-4 md:px-12 lg:px-24 flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-12">
          <h2 className="text-sm font-mono uppercase tracking-widest text-gray-400">
            [ About Us ]
          </h2>
        </div>
        <motion.div style={{ y: yOffset }} className="max-w-4xl">
          <motion.p
            style={{ opacity: textOpacity }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-medium leading-[1.1] tracking-tight"
          >
            We are a digital agency pushing the boundaries of creativity and technology. We build immersive experiences that leave a lasting impact.
          </motion.p>
        </motion.div>
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
          {[
            { title: 'Innovation', desc: 'Leveraging AI and cutting-edge tech.' },
            { title: 'Craftsmanship', desc: 'Pixel-perfect design and robust code.' },
            { title: 'Perspective', desc: 'Unique angles via industrial drones.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-2xl font-display">{item.title}</h3>
              <p className="text-gray-400 font-sans">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
