'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/#team', label: 'Team' },
  { href: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 md:px-8 md:py-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-3 text-white shadow-[0_10px_40px_rgba(0,0,0,0.18)] backdrop-blur-md md:px-6">
          <Link href="/" className="hover-target text-xl font-display font-bold uppercase tracking-tighter transition-opacity hover:opacity-70 md:text-2xl">
            SMV
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            className="hover-target rounded-full border border-white/10 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.3em] text-gray-200 transition-colors hover:bg-white hover:text-black md:px-5"
          >
            Menu
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/72 px-4 py-4 backdrop-blur-md md:px-8 md:py-6"
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex min-h-full max-w-7xl flex-col rounded-[2rem] border border-white/10 bg-zinc-950/95 p-6 text-white shadow-[0_30px_120px_rgba(0,0,0,0.45)] md:p-10"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <p className="text-[11px] font-mono uppercase tracking-[0.35em] text-gray-500">
                  Navigation
                </p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover-target rounded-full border border-white/10 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.3em] text-gray-200 transition-colors hover:bg-white hover:text-black"
                >
                  Close
                </button>
              </div>

              <nav className="flex flex-1 flex-col justify-center gap-3 py-10 md:gap-5 md:py-16">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: index * 0.04, duration: 0.28 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="group hover-target flex items-center justify-between rounded-[1.5rem] border border-transparent px-4 py-4 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.03] md:px-6 md:py-5"
                    >
                      <span className="text-4xl font-display uppercase tracking-tighter transition-transform duration-300 group-hover:translate-x-2 md:text-7xl">
                        {item.label}
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-[0.35em] text-gray-500">
                        0{index + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] font-mono uppercase tracking-[0.3em] text-gray-500 md:flex-row md:items-center md:justify-between">
                <span>Minimal Motion</span>
                <span>SMV Agency</span>
                <span>Digital Excellence</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
