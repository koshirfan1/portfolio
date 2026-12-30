import Link from 'next/link';

export default function Nav() {
  return (
    <header className="glass fixed inset-x-0 top-0 z-20">
      <nav className="wrap flex h-16 items-center justify-between text-sm">
        <Link href="/" aria-label="BridgeForge Studio home" className="flex items-center gap-2 font-display text-lg font-bold">
          <img src="/icon.svg" alt="" className="h-7 w-7" />
          <span className="hidden sm:inline">BridgeForge Studio</span>
        </Link>
        <div className="flex gap-5 md:gap-6">
          <Link href="/#work" className="hover:text-white">Work</Link>
          <Link href="/#services" className="hidden hover:text-white md:block">Services</Link>
          <Link href="/#packages" className="hover:text-white">Packages</Link>
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/#contact" className="hover:text-white">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
