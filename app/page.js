import Hero from '../components/Hero';
import Work from '../components/Work';
import Contact from '../components/Contact';
import { BeforeAfter, Packages, Faq } from '../components/Extras';

const services = [
  ['3D Product Animation', 'Your product in motion, from hero shots to exploded views.'],
  ['CGI Commercial Ads', 'Full commercials without a physical shoot.'],
  ['AI Video Production', 'AI-assisted visuals, finished by hand.'],
  ['Brand Visualization', 'Key visuals that keep every launch consistent.'],
  ['Architectural Visualization', 'Show a property before it is built.'],
  ['Motion Graphics', 'Titles, logo animation and social cutdowns.'],
];
const steps = [
  ['01', 'Discovery', 'Understanding brand goals.'],
  ['02', 'Concept Design', 'Creating storyboard and visual direction.'],
  ['03', '3D Production', 'Modeling, animation, lighting and rendering.'],
  ['04', 'Final Delivery', 'Cinema-quality advertisement.'],
];
const reasons = ['Hollywood-quality visuals', 'Modern AI workflow', 'Fast production', 'Brand-focused storytelling'];

export default function Page() {
  return (
    <>
      <header className="glass fixed inset-x-0 top-0 z-20">
        <nav className="wrap flex h-16 items-center justify-between text-sm">
          <a href="#" className="flex items-center gap-2 font-display text-lg font-bold">
              <svg viewBox="0 0 64 64" className="h-7 w-7" fill="none" stroke="#e9edf2" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
                <path d="M12 46C12 16 52 16 52 46M8 46H56M23 29V46M32 24V46M41 29V46" />
              </svg>
              BridgeForge Studio
            </a>
          <div className="flex gap-6">
            {['Work', 'Services', 'Process'].map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hidden hover:text-white md:block">{n}</a>)}
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>
      <main>
        <Hero />
        <section className="section wrap grid gap-10 md:grid-cols-2">
          <h2 className="h2 silver">Where Creativity Meets Technology</h2>
          <div>
            <p className="text-lg text-neutral-300">BridgeForge Studio creates next-generation product commercials for perfume, watch, automotive, tech, real estate and ecommerce brands.</p>
            <ul className="mt-8">
              {['Blender 3D', 'CGI Animation', 'AI Visual Effects', 'Motion Design', 'Product Visualization'].map((s) => <li key={s} className="border-t border-white/10 py-3 font-display text-xl">{s}</li>)}
            </ul>
          </div>
        </section>
        <Work />
        <BeforeAfter />
        <section id="services" className="bg-neutral-950">
          <div className="section wrap">
            <h2 className="h2">Services</h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(([t, d]) => (
                <div key={t} className="glass rounded-2xl p-8 transition hover:-translate-y-1 hover:border-white/40">
                  <h3 className="text-xl font-semibold">{t}</h3><p className="mt-3 text-sm text-neutral-400">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="process" className="section wrap">
          <h2 className="h2">Process</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {steps.map(([n, t, d]) => (
              <li key={n} className="border-t border-white/30 pt-6">
                <span className="silver font-display text-4xl font-bold">{n}</span>
                <h3 className="mt-4 text-xl">{t}</h3><p className="mt-2 text-sm text-neutral-400">{d}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="bg-neutral-950">
          <div className="section wrap">
            <h2 className="h2">Why choose us</h2>
            <ul className="mt-10">{reasons.map((r) => <li key={r} className="silver border-t border-white/10 py-5 font-display text-2xl md:text-4xl">{r}</li>)}</ul>
          </div>
        </section>
        <Packages />
        <Faq />
        <section id="contact" className="section wrap max-w-4xl">
          <h2 className="h2 mb-10">Let’s Create Something Extraordinary</h2>
          <Contact />
        </section>
      </main>
      <footer className="wrap border-t border-white/10 py-8 pb-24 text-center text-sm text-neutral-500">
        <p>© 2026 BridgeForge Studio, bridgeforge.shop</p>
        <p className="mt-2"><a href="mailto:khandev1211@gmail.com" className="hover:text-white">khandev1211@gmail.com</a></p>
        <p className="mt-2"><a href="https://wa.me/923433791141" className="hover:text-white">WhatsApp: +92 343 3791141</a></p>
      </footer>
      <a href="https://wa.me/923433791141?text=Hi%20BridgeForge%2C%20I%20want%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" className="btn-solid fixed bottom-5 right-5 z-20 shadow-lg">WhatsApp</a>
    </>
  );
}
