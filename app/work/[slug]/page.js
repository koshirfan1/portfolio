import Link from 'next/link';
import { projects } from '../../../lib/projects';

const ready = projects.filter((p) => !p.soon);
const find = (slug) => ready.find((p) => p.slug === slug);
const poster = (p) => p.video.replace('/media/', '/media/poster-').replace('.mp4', '.jpg');

export const dynamicParams = false;
export const generateStaticParams = () => ready.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const p = find((await params).slug);
  const title = `${p.title} | BridgeForge Studio`;
  const url = `/work/${p.slug}`;
  return { title, description: p.text, alternates: { canonical: url }, openGraph: { title, description: p.text, url, images: [poster(p)] } };
}

export default async function Project({ params }) {
  const p = find((await params).slug);
  const wa = `https://wa.me/923433791141?text=${encodeURIComponent(`Hi BridgeForge, I saw the ${p.title} and want something similar.`)}`;
  const base = 'https://bridgeforge.shop';
  const ld = { '@context': 'https://schema.org', '@type': 'VideoObject', name: p.title, description: p.text, thumbnailUrl: base + poster(p),
    contentUrl: base + p.video, uploadDate: '2026-12-30', duration: `PT${parseInt(p.length, 10)}S` };
  return (
    <main className="wrap pb-20 pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/#work" className="btn-line">Back to all work</Link>
      <div className="mt-10 grid items-start gap-10 md:grid-cols-2">
        <video src={p.video} poster={poster(p)} controls playsInline preload="metadata" className="mx-auto max-h-[80svh] w-full rounded-2xl bg-neutral-950" />
        <div>
          <p className="text-sm text-neutral-400">{p.cat}, studio concept</p>
          <h1 className="silver mt-2 text-3xl font-bold md:text-5xl">{p.title}</h1>
          <p className="mt-6 text-lg text-neutral-300">{p.text}</p>
          <p className="mt-4 text-neutral-400">{p.story}</p>
          <p className="mt-6 border-t border-white/10 pt-4 text-sm text-neutral-500">Length: {p.length}. Made with Blender.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-solid">Discuss on WhatsApp</a>
            <Link href="/#contact" className="btn-line">Start A Project</Link>
          </div>
          <nav className="mt-10 text-sm text-neutral-400" aria-label="More projects">
            {ready.filter((o) => o.slug !== p.slug).map((o) => <Link key={o.slug} href={`/work/${o.slug}`} className="block py-1 hover:text-white">{o.title}</Link>)}
          </nav>
        </div>
      </div>
    </main>
  );
}
