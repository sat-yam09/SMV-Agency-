'use client';

import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import Image from 'next/image';

const images = [
  'https://picsum.photos/seed/g1/800/1000',
  'https://picsum.photos/seed/g2/800/1000',
  'https://picsum.photos/seed/g3/800/1000',
  'https://picsum.photos/seed/g4/800/1000',
  'https://picsum.photos/seed/g5/800/1000',
  'https://picsum.photos/seed/g6/800/1000',
  'https://picsum.photos/seed/g7/800/1000',
  'https://picsum.photos/seed/g8/800/1000',
  'https://picsum.photos/seed/g9/800/1000',
];

function GalleryItem({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useMotionValue(1000);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
      distance.set(dist);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [distance]);

  // Scale down as distance increases. Max scale 1.2, min scale 0.9.
  const scale = useTransform(distance, [0, 500], [1.2, 0.9]);
  const springScale = useSpring(scale, { stiffness: 200, damping: 20 });

  return (
    <motion.div
      ref={ref}
      style={{ scale: springScale }}
      className="relative w-full aspect-[4/5] overflow-hidden rounded-xl hover-target"
    >
      <Image 
        src={src} 
        alt="Gallery image" 
        fill 
        className="object-cover" 
        referrerPolicy="no-referrer" 
      />
    </motion.div>
  );
}

export default function MouseScaleGallery() {
  return (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-16">
      {images.map((src, i) => (
        <GalleryItem key={i} src={src} />
      ))}
    </div>
  );
}
