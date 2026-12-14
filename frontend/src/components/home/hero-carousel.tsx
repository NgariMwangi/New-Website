'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';

const slides = [
  { name: 'Shell', src: '/images/stations/shell-vivo.jpg', alt: 'Shell service station with a yellow and red canopy and multiple fuel dispensers', credit: 'Vivo Energy', source: 'https://www.vivoenergy.com/en/our-business/retail' },
  { name: 'TotalEnergies', src: '/images/stations/total-madagascar.webp', alt: 'TotalEnergies service station in Madagascar with a branded canopy, fuel pumps and shop', credit: 'TotalEnergies Madagascar', source: 'https://totalenergies.mg/inauguration-de-deux-stations-service-nouvelle-generation-un-double-historique-signe-totalenergies' },
  { name: 'Puma Energy', src: '/images/stations/puma.jpg', alt: 'Puma Energy petrol station with branded canopy and fuel dispensers', credit: 'Puma Energy', source: 'https://pumaenergy.com/retail/' },
  { name: 'Oryx Energies', src: '/images/stations/oryx-clear-hero.webp', alt: 'Oryx service station with a branded canopy, fuel pumps and Oasis shop', credit: 'Oryx Energies (cropped)', source: 'https://www.oryxenergies.com/what-we-do/shop-and-services' },
  { name: 'Rubis Energies', src: '/images/stations/rubis-koinange-hero.jpg', alt: 'Rubis Koinange service station in Nairobi, with branded canopy, sign and fuel pumps', credit: 'Spartan Photography Kenya / CC BY 4.0 (cropped)', source: 'https://commons.wikimedia.org/wiki/File:Rubis_Koinange_Service_Station.jpg' },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const stage = document.querySelector<HTMLElement>('.hero-stage');
    const copy = stage?.querySelector<HTMLElement>('.hero-copy');
    const regions = stage?.querySelector<HTMLElement>('.hero-regions');
    if (!stage || !copy || !regions) return;

    const update = () => {
      const height = regions.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 16;
      stage.style.setProperty('--hero-photo-height', `${height}px`);
    };
    const observer = new ResizeObserver(update);
    observer.observe(copy);
    observer.observe(regions);
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      stage.style.removeProperty('--hero-photo-height');
    };
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || hovering || keyboardFocus) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(index => (index + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, hovering, keyboardFocus, active]);

  const slide = slides[active];
  return <>
    <div className="hero-carousel-images">
      {slides.map((item, index) => <Image key={item.name} className={`hero-scene hero-carousel-image${index === active ? ' is-active' : ''}`}
        src={item.src} alt={item.alt} fill sizes="100vw" quality={90}
        priority={index === 0} loading={index === 0 ? undefined : 'eager'} aria-hidden={index !== active} />)}
    </div>
    <div className="hero-carousel-controls" role="group" aria-label="Petrol station photographs"
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovering(true); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setHovering(false); }}
      onFocusCapture={event => { if (event.target.matches(':focus-visible')) setKeyboardFocus(true); }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false); }}>
      <div className="hero-carousel-stations">
        {slides.map((item, index) => <button key={item.name} type="button" aria-label={`Show ${item.name} station`}
          aria-pressed={index === active} onClick={() => setActive(index)}>{item.name}</button>)}
        {!reducedMotion && <button type="button" className="hero-carousel-toggle" aria-label={paused ? 'Resume image rotation' : 'Pause image rotation'} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>}
      </div>
      <a className="hero-carousel-credit" href={slide.source} target="_blank" rel="noopener noreferrer">Illustrative station photo · {slide.credit}</a>
    </div>
  </>;
}
