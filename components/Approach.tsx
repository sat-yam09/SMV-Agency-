'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const steps = [
  { num: '01', title: 'Discovery', desc: 'Understanding your goals and target audience.' },
  { num: '02', title: 'Strategy', desc: 'Defining the roadmap and technical architecture.' },
  { num: '03', title: 'Execution', desc: 'Building, designing, and filming with precision.' },
  { num: '04', title: 'Delivery', desc: 'Launching and optimizing for maximum impact.' },
];

export default function Approach() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const pathLength = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  return (
    <section ref={containerRef} className="relative bg-zinc-950 py-32 px-4 md:px-12 lg:px-24 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-24">
          <h2 className="text-sm font-mono uppercase tracking-widest text-gray-400">
            [ Our Approach ]
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-24">
          {/* Left Side: SVG Line */}
          <div className="hidden md:flex justify-center items-center relative">
            <svg
              width="200"
              height="600"
              viewBox="0 0 200 600"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute top-0 left-1/2 -translate-x-1/2"
            >
              <path
                d="M100 0 C 200 150, 0 300, 100 450 C 200 600, 100 600, 100 600"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="4"
                fill="none"
              />
              <motion.path
                d="M100 0 C 200 150, 0 300, 100 450 C 200 600, 100 600, 100 600"
                stroke="white"
                strokeWidth="4"
                fill="none"
                style={{ pathLength }}
              />
            </svg>
          </div>

          {/* Right Side: Steps */}
          <div className="flex flex-col justify-center gap-16">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ delay: i * 0.2, duration: 0.8 }}
                className="flex gap-8 items-start"
              >
                <div className="text-4xl font-display font-bold text-gray-600">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-3xl font-display mb-4">{step.title}</h3>
                  <p className="text-gray-400 font-sans text-lg">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
