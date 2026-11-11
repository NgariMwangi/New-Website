import { PageHero } from '@/components/page-hero';
import { Button } from '@/components/ui';
export const metadata={title:'News & Insights',description:'Updates and engineering insights from NexGen Fuel Works.',alternates:{canonical:'/news'}};
export default function News(){return <><PageHero label="News & Insights" title="Knowledge From the Field." description="Company updates and petroleum engineering insights."/><section className="section"><div className="container empty-state"><h2>Updates are on the way.</h2><p className="section-intro" style={{margin:'20px auto'}}>There are no published articles yet. Explore our services and current programmes in the meantime.</p><Button href="/projects">Explore Our Work</Button></div></section></>;}
