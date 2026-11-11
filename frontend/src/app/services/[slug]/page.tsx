import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { services } from '@/data/company';
import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui';
export function generateStaticParams() { return services.map(s => ({ slug:s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) { const {slug}=await params; const s=services.find(s=>s.slug===slug); return { title:s?.title, description:s?.description, alternates:{canonical:`/services/${slug}`} }; }
export default async function Service({ params }: { params: Promise<{slug:string}> }) { const {slug}=await params; const s=services.find(s=>s.slug===slug); if(!s) notFound(); return <><PageHero label="Services" title={s.title} description={s.description} photo={s.image}/><section className="section"><div className="container detail-grid"><div className="detail-copy"><h2>Expertise across the full lifecycle.</h2><p>{s.description}</p><p>Our teams assess your site and requirements, specify suitable equipment and materials, install and commission, then provide ongoing maintenance and calibration support.</p><h2>Our capabilities</h2><ul>{s.capabilities.map(c=><li key={c}><Check size={18}/>{c}</li>)}</ul></div><aside className="detail-aside"><h3>Let’s discuss your site.</h3><p>Speak to our team about your requirements, location and scope of work.</p><Button href={`/request-quote?service=${s.slug}`}>Request a Quotation</Button></aside></div></section></>; }
