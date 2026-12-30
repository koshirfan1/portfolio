import Link from 'next/link';

export default function Footer() {
  return (
    <>
      <footer className="wrap border-t border-white/10 py-8 pb-24 text-center text-sm text-neutral-500">
        <p className="flex justify-center gap-6"><Link href="/#work" className="hover:text-white">Work</Link><Link href="/about" className="hover:text-white">About</Link><Link href="/#contact" className="hover:text-white">Contact</Link></p>
        <p className="mt-3"><a href="mailto:khandev1211@gmail.com" className="hover:text-white">khandev1211@gmail.com</a></p>
        <p className="mt-2"><a href="https://wa.me/923433791141" className="hover:text-white">WhatsApp: +92 343 3791141</a></p>
        <p className="mt-3">© 2026 BridgeForge Studio, bridgeforge.shop</p>
      </footer>
      <a href="https://wa.me/923433791141?text=Hi%20BridgeForge%2C%20I%20want%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" className="btn-solid fixed bottom-5 right-5 z-20 shadow-lg">WhatsApp</a>
    </>
  );
}
