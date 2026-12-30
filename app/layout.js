import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { Syne, Manrope } from 'next/font/google';

const display = Syne({ subsets: ['latin'], variable: '--display' });
const body = Manrope({ subsets: ['latin'], variable: '--body' });
const url = 'https://bridgeforge.shop';
const title = 'BridgeForge Studio | CGI Commercials and 3D Product Animation';
const description = 'Premium 3D CGI commercials, product animation and AI visual production for luxury, automotive, tech, real estate and ecommerce brands.';

export const metadata = {
  metadataBase: new URL(url), title, description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url, siteName: 'BridgeForge Studio', type: 'website' },
};

export default function Layout({ children }) {
  const ld = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'BridgeForge Studio', url, description };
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
