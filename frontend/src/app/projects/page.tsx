import { PageHero } from '@/components/page-hero';
import { Catalogue } from '@/components/catalogue';
export const metadata={title:'Projects & Active Programmes',description:'Explore NexGen petroleum engineering, maintenance, calibration and civil works across East Africa.',alternates:{canonical:'/projects'}};
export default function Projects(){return <><PageHero label="Projects" title="Engineering Across East Africa." description="Field work and active programmes across Kenya, Uganda and Tanzania. Explore our work by country and service."/><section className="section"><div className="container"><Catalogue kind="projects"/></div></section></>;}
