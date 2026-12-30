'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { projects } from '../lib/projects';

// Video tab download hoti hai jab card screen ke qareeb aaye.
function Clip({ src }) {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: 0.5 });
  const near = useInView(ref, { once: true, margin: '300px' });
  useEffect(() => {
    if (visible) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [visible, near]);
  return <video ref={ref} src={near ? src : undefined} poster={src.replace('/media/', '/media/poster-').replace('.mp4', '.jpg')} muted loop playsInline preload="none" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />;
}

export default function Work() {
  return (
    <section id="work" className="section wrap" style={{ perspective: 1200 }}>
      <h2 className="h2">Selected work</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
        {projects.map((p) => (
          <motion.article key={p.title} whileHover={{ rotateX: 3, rotateY: -3, y: -6 }}
            className={`glass group flex flex-col overflow-hidden rounded-2xl ${p.soon || p.wide ? 'md:col-span-full' : ''}`}>
            {p.soon ? (
              <div className="grid h-48 place-items-center font-display text-2xl" style={{ background: `radial-gradient(circle at 50% 30%, ${p.tone}88, #08090b 75%)` }}>Coming soon</div>
            ) : (
              <Link href={`/work/${p.slug}`} aria-label={p.title} className={`block overflow-hidden bg-black ${p.wide ? 'aspect-video' : 'aspect-[4/5]'}`}><Clip src={p.video} /></Link>
            )}
            <div className="flex flex-1 flex-col items-start p-6">
              <p className="text-sm text-neutral-400">{p.cat}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm text-neutral-300">{p.text}</p>
              <div className="mt-auto pt-5">
                {p.soon ? <a href="#contact" className="btn-line">Start A Project</a> : <Link href={`/work/${p.slug}`} className="btn-line">View Project</Link>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
