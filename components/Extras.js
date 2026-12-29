'use client';
import { useState } from 'react';

const wa = (msg) => `https://wa.me/923433791141?text=${encodeURIComponent(msg)}`;

// Apne rates aur kaam ke mutabiq yahan badlein.
const packages = [
  ['Starter', '$50', ['6 second product video', 'One product', 'One revision']],
  ['Commercial', '$120', ['15 second commercial', 'Music and brand end card', 'Two revisions']],
  ['Cinematic', '$300+', ['30 second commercial', 'Storyboard before production', 'Three revisions']],
];
const faq = [
  ['What do you need from me?', 'Clear product photos from every side, the dimensions, your logo and any reference videos you like.'],
  ['How long does delivery take?', 'It depends on the length and detail of the video. We agree on a delivery date before work starts.'],
  ['How do revisions work?', 'Each package includes a set number of revision rounds. We share previews before the final render.'],
  ['How do I pay?', 'Payment terms are agreed with you before the project starts.'],
];

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <section className="section wrap grid items-center gap-10 md:grid-cols-2">
      <div>
        <h2 className="h2">From clay model to final frame</h2>
        <p className="mt-6 text-neutral-300">Drag the slider to see how a plain 3D model becomes a finished commercial shot with materials, light and reflections.</p>
      </div>
      <div className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-2xl border border-white/10">
        <img src="/media/noctave-final.png" alt="Final render of NOCTAVE earbuds in their case" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <img src="/media/noctave-clay.png" alt="Clay model of the same shot" loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }} />
        <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare clay model and final render"
          className="absolute inset-x-4 bottom-4 accent-white" />
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section id="packages" className="section wrap">
      <h2 className="h2">Packages</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {packages.map(([name, price, items]) => (
          <div key={name} className="glass flex flex-col rounded-2xl p-8">
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="silver mt-3 font-display text-4xl font-bold">{price}</p>
            <ul className="my-6 text-sm text-neutral-300">{items.map((i) => <li key={i} className="border-t border-white/10 py-2">{i}</li>)}</ul>
            <a href={wa(`Hi BridgeForge, I am interested in the ${name} package.`)} target="_blank" rel="noopener noreferrer" className="btn-line mt-auto text-center">Ask on WhatsApp</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section wrap max-w-4xl">
      <h2 className="h2 mb-10">Questions</h2>
      {faq.map(([q, a]) => (
        <details key={q} className="border-t border-white/10 py-5">
          <summary className="cursor-pointer font-display text-lg">{q}</summary>
          <p className="mt-3 text-neutral-400">{a}</p>
        </details>
      ))}
    </section>
  );
}
