'use client';

import { useRef, useEffect } from 'react';
import { useScroll } from 'motion/react';

export default function CanvasSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Generate Torus points
    const points: {x: number, y: number, z: number}[] = [];
    const R = 200; // Major radius
    const r = 80;  // Minor radius
    for (let i = 0; i < 80; i++) {
      for (let j = 0; j < 40; j++) {
        const u = (i / 80) * Math.PI * 2;
        const v = (j / 40) * Math.PI * 2;
        const x = (R + r * Math.cos(v)) * Math.cos(u);
        const y = (R + r * Math.cos(v)) * Math.sin(u);
        const z = r * Math.sin(v);
        points.push({x, y, z});
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(scrollYProgress.get());
    };
    window.addEventListener('resize', resize);
    resize();

    function renderFrame(progress: number) {
      if (!ctx || !canvas) return;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Smooth continuous rotation
      const rotationX = progress * Math.PI * 2 + 1;
      const rotationY = progress * Math.PI * 4;
      
      // Scale up massively to fly through
      const scale = 1 + Math.pow(progress, 3) * 25;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        
        // Rotate X
        let y1 = p.y * Math.cos(rotationX) - p.z * Math.sin(rotationX);
        let z1 = p.y * Math.sin(rotationX) + p.z * Math.cos(rotationX);
        
        // Rotate Y
        let x2 = p.x * Math.cos(rotationY) + z1 * Math.sin(rotationY);
        let z2 = -p.x * Math.sin(rotationY) + z1 * Math.cos(rotationY);
        
        let y2 = y1;

        // Apply scale
        x2 *= scale;
        y2 *= scale;
        z2 *= scale;

        // 3D Projection
        const cameraZ = 800;
        if (z2 + cameraZ < 10) continue; // Behind camera

        const perspective = cameraZ / (cameraZ + z2);
        const px = cx + x2 * perspective;
        const py = cy + y2 * perspective;

        const size = Math.max(0.5, 2 * perspective);
        
        // Fade out points that are too close to camera
        const alpha = Math.min(1, Math.max(0, (z2 + cameraZ) / 300));
        
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.globalAlpha = 1;
    }

    const unsubscribe = scrollYProgress.on('change', (latest) => {
      renderFrame(latest);
    });

    renderFrame(0);

    return () => {
      window.removeEventListener('resize', resize);
      unsubscribe();
    };
  }, [scrollYProgress]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-difference">
          <h2 className="text-5xl md:text-[8vw] font-display uppercase tracking-tighter text-white leading-none text-center">
            Into The <br/> <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Void</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
