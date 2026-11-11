'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight, Phone, Mail } from 'lucide-react';
import { company, services } from '@/data/company';

const links = [
  { label: 'Home', href: '/' }, { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' }, { label: 'Products', href: '/products' },
  { label: 'Projects', href: '/projects' }, { label: 'Partners', href: '/partners' },
  { label: 'Contact', href: '/contact' },
];
const categories = ['Dispensers', 'Controllers', 'Electronics', 'Metering', 'Hydraulics', 'Nozzles & hoses', 'Air equipment', 'Accessories'];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dropdownTriggers = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setExpanded(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (expanded) { dropdownTriggers.current[expanded]?.focus(); setExpanded(null); }
      else if (open) { setOpen(false); trigger.current?.focus(); }
    };
    const wide = window.matchMedia('(min-width: 1101px)');
    const resize = () => { if (wide.matches) { setOpen(false); setExpanded(null); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    wide.addEventListener('change', resize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      wide.removeEventListener('change', resize);
    };
  }, [expanded, open]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const trap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const nodes = [trigger.current, ...Array.from(navRef.current?.querySelectorAll<HTMLElement>('a,button') || [])].filter((node): node is HTMLElement => node !== null);
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', trap); };
  }, [open]);
  function close() { setOpen(false); setExpanded(null); }

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-is-open' : ''}`}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(null); }}>
      <div className="site-utility"><div className="container site-utility-inner">
        <p>ENGINEERING EAST AFRICA <span>Kenya / Uganda / Tanzania</span></p>
        <div><a href={`mailto:${company.email}`}><Mail size={12} aria-hidden="true" />{company.email}</a><a href="tel:+254100254002"><Phone size={12} aria-hidden="true" />{company.phone}</a></div>
      </div></div>
      <div className="container site-header-inner">
        <Link href="/" className="site-brand" aria-label="NexGen Fuel Works home" onClick={close}><Image src="/images/nexgen.svg" width={272} height={55} alt="NexGen Fuel Works" priority /></Link>
        <button ref={trigger} className="site-menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => { setOpen(!open); setExpanded(null); }}><span>{open ? 'Close' : 'Menu'}</span>{open ? <X size={22} /> : <Menu size={22} />}</button>
        <nav ref={navRef} id="main-nav" aria-label="Main navigation" className={`site-nav ${open ? 'is-open' : ''}`}>
          <div className="site-mobile-heading"><p>EXPLORE NEXGEN</p><span>Engineering the next chapter.</span></div>
          {links.map(link => {
            const dropdown = link.href === '/services' || link.href === '/products';
            const active = path === link.href || (link.href !== '/' && path.startsWith(link.href));
            const isExpanded = expanded === link.href;
            const menuId = `nav-${link.href.slice(1)}-panel`;
            return <div className="site-nav-item" key={link.href}>
              <div className={`site-nav-row ${active ? 'is-active' : ''} ${isExpanded ? 'is-expanded' : ''}`}>
                <Link href={link.href} aria-current={active ? 'page' : undefined} onClick={close}>{link.label}</Link>
                {dropdown && <button ref={node => { dropdownTriggers.current[link.href] = node; }} aria-label={`Expand ${link.href === '/products' ? 'Products & Spare Parts' : link.label}`} aria-expanded={isExpanded} aria-controls={menuId} onClick={() => setExpanded(isExpanded ? null : link.href)}><ChevronDown size={14} aria-hidden="true" /></button>}
              </div>
              {dropdown && isExpanded && <div id={menuId} className="site-mega"><div className="container site-mega-inner">
                <div className="site-mega-intro"><p>{link.href === '/services' ? 'OUR ENGINEERING CAPABILITIES' : 'PRODUCTS & SPARE PARTS'}</p><h2>{link.href === '/services' ? 'One partner. Every stage.' : 'Genuine equipment. Local support.'}</h2><Link href={link.href} onClick={close}>Explore {link.label.toLowerCase()}<ArrowRight size={17} aria-hidden="true" /></Link></div>
                <div className="site-mega-links">{link.href === '/services' ? services.map(service => <Link key={service.slug} href={`/services/${service.slug}`} onClick={close}><span><strong>{service.title}</strong><small>{service.short}</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link>) : categories.map(category => <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} onClick={close}><span><strong>{category}</strong><small>Browse the catalogue</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link>)}</div>
              </div></div>}
            </div>;
          })}
          <div className="site-nav-action"><Link className="site-nav-quote" href="/request-quote" onClick={close}>Request a Quote<span><ArrowUpRight size={18} aria-hidden="true" /></span></Link></div>
          <div className="site-mobile-contact"><span>LET&apos;S TALK ABOUT YOUR PROJECT</span><a href="tel:+254100254002">{company.phone}<ArrowUpRight size={18} aria-hidden="true" /></a><a href={`mailto:${company.email}`}>{company.email}</a><p>Kenya / Uganda / Tanzania</p></div>
        </nav>
      </div>
    </header>
  );
}
