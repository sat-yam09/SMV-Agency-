'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { teamMembers } from '@/lib/team';

export default function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="team" className="relative bg-black py-32 px-4 md:px-12 lg:px-24 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col gap-6 border-b border-white/20 pb-8 md:mb-24 md:flex-row md:items-end md:justify-between">
          <h2 className="text-sm font-mono uppercase tracking-widest text-gray-400">
            [ The Collective ]
          </h2>
          <div className="text-xs font-mono text-gray-500 md:text-right">
            <p>EST. 2026</p>
            <p>GLOBAL</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {teamMembers.map((member, index) => (
            <Link
              key={member.slug}
              href={`/team/${member.slug}`}
              className="group relative flex flex-col hover-target"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden rounded-lg mb-6 bg-zinc-900">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0 grayscale"
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                />
                
                <motion.div 
                  className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 opacity-100 transition-opacity duration-300 md:items-center md:justify-center md:p-6 md:opacity-0 md:group-hover:opacity-100"
                >
                  <span className="text-white font-mono text-xs tracking-widest border border-white/30 px-4 py-2 rounded-full backdrop-blur-sm">
                    VIEW PROFILE
                  </span>
                </motion.div>

                <div className="absolute top-4 left-4 text-[10px] font-mono text-white mix-blend-difference opacity-100 transition-opacity duration-500 delay-100 md:opacity-0 md:group-hover:opacity-100">
                  ID: {member.id}
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-display uppercase tracking-tighter mb-1">{member.name}</h3>
                  <p className="text-sm font-mono text-gray-400">{member.role}</p>
                </div>
                <span className="text-xs font-mono text-gray-600">0{index + 1}</span>
              </div>
              
              <motion.div 
                className="h-[1px] bg-white mt-4 origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
