'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

// Nayi video: public/media mein rakhein (25 MB se chhoti), video add karein aur soon hata dein.
const projects = [
  { title: 'Luxury Perfume CGI Commercial', cat: 'CGI Commercial', video: '/media/mavrelle.mp4', text: 'MAVRELLE: a cinematic perfume advertisement with glass, gold detail and luxury lighting.' },
  { title: 'Luxury Watch Animation', cat: '3D Product Animation', video: '/media/orvane.mp4', text: 'ORVANE: a high-detail mechanical watch commercial with macro shots and realistic materials.' },
  { title: 'Tech Product Animation', cat: 'Product Launch', video: '/media/noctave.mp4', text: 'NOCTAVE ARC ONE: futuristic product launch animation.' },
  { title: 'Automotive CGI Advertisement', cat: 'Automotive', soon: true, tone: '#7a2f36', text: 'A cinematic car commercial with dynamic camera movement and realistic environments.' },
  { title: 'Real Estate 3D Experience', cat: 'Architecture', soon: true, tone: '#3f6b5c', text: 'Architectural visualization and walkthrough.' },
];

// Card ki video tab chalti hai jab screen par nazar aaye (phone par bhi).
function Clip({ src }) {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: 0.5 });
  // Video tab download hoti hai jab card screen ke qareeb aaye.
  const near = useInView(ref, { once: true, margin: '300px' });
  useEffect(() => {
    if (visible) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [visible, near]);
  return <video ref={ref} src={near ? src : undefined} muted loop playsInline preload="none" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />;
}

export default function Work() {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const show = (p) => { setOpen(p); dialog.current.showModal(); };
  return (
    <section id="work" className="section wrap" style={{ perspective: 1200 }}>
      <h2 className="h2">Selected work</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-6">
        {projects.map((p) => (
          <motion.article key={p.title} whileHover={{ rotateX: 3, rotateY: -3, y: -6 }}
            className={`glass group flex flex-col overflow-hidden rounded-2xl ${p.soon ? 'md:col-span-3' : 'md:col-span-2'}`}>
            {p.soon ? (
              <div className="grid h-48 place-items-center font-display text-2xl" style={{ background: `radial-gradient(circle at 50% 30%, ${p.tone}88, #08090b 75%)` }}>Coming soon</div>
            ) : (
              <div className="aspect-[4/5] overflow-hidden bg-black"><Clip src={p.video} /></div>
            )}
            <div className="flex flex-1 flex-col items-start p-6">
              <p className="text-sm text-neutral-400">{p.cat}</p>
              <h3 className="mt-1 text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm text-neutral-300">{p.text}</p>
              {!p.soon && <p className="mt-3 text-xs text-neutral-500">Tools: Blender</p>}
              <div className="mt-auto pt-5">
                {p.soon ? <a href="#contact" className="btn-line">Start A Project</a> : <button onClick={() => show(p)} className="btn-line">View Project</button>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setOpen(null)} className="w-[min(56rem,92vw)] rounded-2xl border border-white/10 bg-neutral-950 p-0 text-neutral-100 backdrop:bg-black/90">
        {open && (
          <>
            <video src={open.video} controls autoPlay playsInline className="max-h-[65vh] w-full bg-black object-contain" />
            <div className="p-8">
              <h3 className="text-2xl font-semibold">{open.title}</h3>
              <p className="mt-3 text-neutral-300">{open.text}</p>
              <button onClick={() => dialog.current.close()} className="btn-solid mt-6">Close</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
