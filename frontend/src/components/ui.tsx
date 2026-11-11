import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
export function Button({ href, children, variant = 'primary' }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }) { return <Link href={href} className={`button button-${variant}`}>{children}<ArrowUpRight size={18} aria-hidden="true" /></Link>; }
export function TextLink({ href, children }: { href: string; children: ReactNode }) { return <Link href={href} className="text-link">{children}<ArrowRight size={19} aria-hidden="true" /></Link>; }
export function SectionHeading({ label, title, children, light = false }: { label: string; title: string; children?: ReactNode; light?: boolean }) { return <div className={`section-heading ${light ? 'light' : ''}`}><p className="eyebrow">{label}</p><h2>{title}</h2>{children && <p className="section-intro">{children}</p>}</div>; }
