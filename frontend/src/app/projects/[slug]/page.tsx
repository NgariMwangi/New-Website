import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { projects,image } from '@/data/company';
import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui';
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);return {title:p?.title,description:p?.description,alternates:{canonical:`/projects/${slug}`}};}
export default async function Project({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();return <><PageHero label="Projects" title={p.title} description={p.description}/><section className="section"><div className="container detail-grid"><div className="detail-copy"><div className="detail-image"><Image src={image(p.image)} alt={p.title} fill sizes="(max-width: 760px) 100vw, 60vw"/></div>{p.slug==='regional-tank-calibration'&&<p className="image-caption">Representative programme photography: tank calibration at TotalEnergies Kireka, Uganda.</p>}<h2>Scope of work</h2><ul>{p.scope.map(s=><li key={s}><Check size={18}/>{s}</li>)}</ul><div className="detail-meta"><span>{p.country}</span><span>{p.category}</span>{p.client&&<span>{p.client}</span>}{p.status&&<span>{p.status}</span>}</div></div><aside className="detail-aside"><h3>Your project. Our expertise.</h3><p>Discuss a similar requirement with your local NexGen team.</p><Button href="/request-quote">Start a Conversation</Button></aside></div></section></>;}
