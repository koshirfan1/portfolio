import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { Syne, Manrope } from 'next/font/google';

const display = Syne({ subsets: ['latin'], variable: '--display' });
const body = Manrope({ subsets: ['latin'], variable: '--body' });
const url = 'https://bridgeforge.shop';
const title = '3D Product Animation & CGI Ads Studio | BridgeForge Studio';
const description = 'CGI commercials and 3D product animation for perfume, watch, car, tech and real estate brands. Based in Pakistan, working worldwide. From $50.';

export const metadata = {
  metadataBase: new URL(url), title, description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url, siteName: 'BridgeForge Studio', type: 'website' },
};

export default function Layout({ children }) {
  const ld = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'BridgeForge Studio', url, description,
    logo: `${url}/icon.svg`, image: `${url}/opengraph-image.jpg`, telephone: '+923433791141', email: 'khandev1211@gmail.com', priceRange: 'From $50',
    areaServed: ['Pakistan', 'Worldwide'], knowsAbout: ['3D product animation', 'CGI commercials', 'Architectural visualization', 'Motion graphics'] };
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
