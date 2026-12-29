'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Scene = dynamic(() => import('./Scene'), { ssr: false });
const reel = ['mavrelle', 'orvane', 'noctave'];

export default function Hero() {
  const [clips, setClips] = useState([]);
  const reduce = useReducedMotion();
  // Phone par sirf ek video, taake data kam lage.
  // Pehle page khulta hai, videos us ke baad load hoti hain.
  useEffect(() => {
    let timer;
    const load = () => {
      timer = setTimeout(() => setClips(window.matchMedia('(min-width: 768px)').matches ? reel : reel.slice(0, 1)), 600);
    };
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
    return () => { clearTimeout(timer); window.removeEventListener('load', load); };
  }, []);
  return (
    <section className="relative flex min-h-svh items-end overflow-hidden">
      <div className="absolute inset-0 grid gap-px md:grid-cols-3" aria-hidden="true">
        {clips.map((name, i) => (
          <motion.div key={name} className="relative overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: i * 0.3 }}>
            <motion.video src={`/media/hero-${name}.mp4`} autoPlay={!reduce} muted loop playsInline className="absolute inset-0 h-full w-full object-cover"
              animate={{ scale: [1, 1.1] }} transition={{ duration: 18, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }} />
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true"><Scene /></div>
      <motion.div className="wrap relative w-full pb-16" initial={{ y: 30 }} animate={{ y: 0 }} transition={{ duration: 1 }}>
        <h1 className="silver max-w-4xl text-4xl font-bold leading-[1.08] sm:text-6xl lg:text-7xl">
          Transform Products Into Cinematic Experiences
        </h1>
        <p className="mt-6 max-w-xl text-neutral-200">
          We create premium 3D CGI commercials, product animations and AI-powered visual experiences that help brands stand out.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#work" className="btn-solid">View Our Work</a>
          <a href="#contact" className="btn-line">Start A Project</a>
        </div>
      </motion.div>
    </section>
  );
}
