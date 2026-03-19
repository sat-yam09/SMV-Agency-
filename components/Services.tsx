'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const services = [
  {
    title: 'Web Development',
    desc: 'High-performance, scalable, and secure web applications built with modern frameworks.',
    color: 'bg-zinc-900',
  },
  {
    title: 'AI Powered Services',
    desc: 'Integrating artificial intelligence to automate, optimize, and innovate your business processes.',
    color: 'bg-zinc-800',
  },
  {
    title: 'Video Editing',
    desc: 'Cinematic video production and post-processing for compelling storytelling.',
    color: 'bg-zinc-700',
  },
  {
    title: 'Industrial Drones',
    desc: 'High-resolution aerial photography and videography for industrial and commercial projects.',
    color: 'bg-zinc-600',
  },
  {
    title: 'Graphic Designing',
    desc: 'Brand identity, UI/UX design, and creative assets that resonate with your audience.',
    color: 'bg-zinc-500',
  },
];

export default function Services() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-80%']);

  return (
    <section id="services" ref={targetRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="absolute top-12 left-4 md:left-12 lg:left-24 z-10">
          <h2 className="text-sm font-mono uppercase tracking-widest text-gray-400">
            [ Our Services ]
          </h2>
        </div>
        
        <motion.div style={{ x }} className="flex gap-8 px-4 md:px-12 lg:px-24">
          {services.map((service, index) => (
            <div
              key={index}
              className={`w-[80vw] md:w-[50vw] lg:w-[35vw] h-[60vh] flex-shrink-0 rounded-3xl p-8 md:p-12 flex flex-col justify-between ${service.color} border border-white/10 shadow-2xl`}
            >
              <div className="text-6xl md:text-8xl font-display font-bold opacity-20">
                0{index + 1}
              </div>
              <div>
                <h3 className="text-3xl md:text-5xl font-display mb-4">{service.title}</h3>
                <p className="text-lg md:text-xl text-gray-300 font-sans">{service.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
