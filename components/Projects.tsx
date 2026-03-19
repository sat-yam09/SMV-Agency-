'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    img: 'https://picsum.photos/seed/ecommerce/800/600',
  },
  {
    title: 'AI Data Analyzer',
    category: 'AI Services',
    img: 'https://picsum.photos/seed/ai/800/600',
  },
  {
    title: 'Corporate Story',
    category: 'Video Editing',
    img: 'https://picsum.photos/seed/video/800/600',
  },
  {
    title: 'Factory Overview',
    category: 'Industrial Drones',
    img: 'https://picsum.photos/seed/drone/800/600',
  },
];

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative bg-black py-32 px-4 md:px-12 lg:px-24 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex justify-between items-end">
          <h2 className="text-sm font-mono uppercase tracking-widest text-gray-400">
            [ Selected Work ]
          </h2>
          <Link href="/gallery" className="text-sm font-mono uppercase tracking-widest border-b border-white pb-1 hover:text-gray-400 transition-colors hover-target">
            View All
          </Link>
        </div>

        <div className="flex flex-col border-t border-white/20">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative border-b border-white/20 py-12 md:py-16 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer hover-target"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="z-10 mix-blend-difference">
                <h3 className="text-4xl md:text-6xl lg:text-8xl font-display font-medium tracking-tighter group-hover:italic transition-all duration-500">
                  {project.title}
                </h3>
                <p className="text-lg font-mono text-gray-400 mt-4 uppercase tracking-widest">
                  {project.category}
                </p>
              </div>

              {/* Floating Image on Hover */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] pointer-events-none z-0 hidden md:block overflow-hidden rounded-xl"
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  scale: hoveredIndex === index ? 1 : 0.8,
                  rotate: hoveredIndex === index ? 0 : -5,
                }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
