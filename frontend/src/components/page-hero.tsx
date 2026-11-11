import Image from 'next/image';
import Link from 'next/link';
import { image } from '@/data/company';
export function PageHero({ label, title, description, photo }: { label: string; title: string; description?: string; photo?: string }) { return <section className="page-hero">{photo && <Image src={image(photo)} alt="" fill priority sizes="100vw" className="page-hero-photo" />}<div className="container"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{label}</span></div><p className="eyebrow">NEXGEN FUEL WORKS / {label.toUpperCase()}</p><h1>{title}</h1>{description && <p>{description}</p>}</div></section>; }
