import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

const capabilities = [
  { number: '01', title: 'Equipment & installation', detail: 'From supply to commissioning', href: '/services/fuel-dispensers' },
  { number: '02', title: 'Connected forecourts', detail: 'Automation, FMS & tank gauging', href: '/services/forecourt-automation' },
  { number: '03', title: 'Precision & maintenance', detail: 'Support across the full lifecycle', href: '/services/tank-calibration' },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <Image className="hero-scene" src="/images/stock/forecourt-dusk.jpg"
          alt="Wide-angle photograph of an illuminated fuel-station canopy and dispensers at dusk, illustrative photography"
          fill priority sizes="100vw" quality={90} />
        <div className="hero-scene-shade" aria-hidden="true" />
        <div className="container hero-composition">
          <div className="hero-copy">
            <p className="hero-kicker"><span aria-hidden="true" /> PETROLEUM ENGINEERING / EAST AFRICA</p>
            <h1 id="hero-title">Engineering the infrastructure that powers <span>East Africa.</span></h1>
            <p className="hero-description">From the first site survey to a fully connected forecourt. Equipment, technology and engineering brought together by one partner.</p>
            <div className="hero-actions">
              <Link href="/services" className="hero-primary">Explore Our Services <span><ArrowUpRight size={20} aria-hidden="true" /></span></Link>
              <Link href="/projects" className="hero-project-link">Discover Our Projects <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
            <div className="hero-regions" role="group" aria-label="Regional operations"><span>KENYA</span><span>UGANDA</span><span>TANZANIA</span></div>
          </div>
          <aside className="hero-project-panel" aria-label="Discuss your next project">
            <div className="hero-panel-top"><span>YOUR NEXT PROJECT</span><ArrowUpRight size={27} aria-hidden="true" /></div>
            <h2><span>Let&apos;s build</span>{' '}<span>what&apos;s next.</span></h2>
            <p>A new site, a network upgrade or the right equipment. Start with our team.</p>
            <Link href="/request-quote">Request a Quotation <ArrowRight size={18} aria-hidden="true" /></Link>
          </aside>
        </div>
        <div className="container hero-scene-footer">
          <a href="#achievements" className="hero-scroll"><ArrowDown size={16} aria-hidden="true" /><span>DISCOVER NEXGEN</span></a>
          <a className="hero-photo-credit" href="https://www.pexels.com/photo/wide-angle-shot-of-a-modern-gas-station-at-dusk-28861585/" target="_blank" rel="noopener noreferrer">Illustrative photo / Jacob Evans, Pexels <ArrowUpRight size={12} aria-hidden="true" /></a>
        </div>
      </div>
      <nav className="hero-capabilities" aria-label="Explore our engineering capabilities">
        <div className="container hero-capabilities-grid">
          {capabilities.map(c => <Link key={c.number} href={c.href}><span className="hero-capability-number">{c.number}</span><div><h2>{c.title}</h2><p>{c.detail}</p></div><ArrowUpRight size={22} aria-hidden="true" /></Link>)}
        </div>
      </nav>
    </section>
  );
}
