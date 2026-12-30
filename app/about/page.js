import Link from 'next/link';

export const metadata = {
  title: 'About | BridgeForge Studio',
  description: 'BridgeForge Studio makes CGI commercials and 3D product animation with Blender.',
  alternates: { canonical: '/about' },
};

const values = [
  ['Story first', 'Every shot has a job: show what makes your product worth wanting.'],
  ['Built in 3D', 'We model, light and animate in Blender, so no physical shoot is needed.'],
  ['Clear process', 'We agree on the direction and delivery date before production starts.'],
];

export default function About() {
  return (
    <main className="wrap pb-24 pt-32">
      <h1 className="silver max-w-3xl text-4xl font-bold md:text-6xl">A studio for products that deserve a film</h1>
      <p className="mt-8 max-w-2xl text-lg text-neutral-300">
        BridgeForge Studio creates CGI commercials, product animations and AI-assisted visuals for brands. The work on this site is made of studio concept films that show what we can build for your product.
      </p>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {values.map(([t, d]) => (
          <div key={t} className="glass rounded-2xl p-8">
            <h2 className="text-xl font-semibold">{t}</h2>
            <p className="mt-3 text-sm text-neutral-400">{d}</p>
          </div>
        ))}
      </div>
      <Link href="/#contact" className="btn-solid mt-12">Start A Project</Link>
    </main>
  );
}
