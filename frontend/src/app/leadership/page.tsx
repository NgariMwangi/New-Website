import { PageHero } from '@/components/page-hero';
import { TeamSection } from '@/components/team-section';
export const metadata = { title: 'Our Team', description: 'Meet the NexGen Fuel Works leadership team across East Africa.', alternates: { canonical: '/leadership' } };
export default function Leadership() { return <><PageHero label="Our Team" title="Expertise united. Across East Africa." description="Meet the people leading our operations, technical delivery and regional growth."/><TeamSection/></>; }
