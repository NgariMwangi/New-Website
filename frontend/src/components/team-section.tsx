import Image from 'next/image';
import { team, image } from '@/data/company';

export function TeamSection({ compact = false }: { compact?: boolean }) {
  const director = team[0];
  return <section className="company-team section" id="our-team"><div className="container">
    <div className="company-section-heading"><p className="eyebrow">OUR TEAM</p><h2>The people behind<br/>every delivery.</h2><p>An experienced, multi-disciplinary leadership team spanning finance, operations, HSSE, HR and business development across East Africa.</p></div>
    <article className="director-panel"><div className="director-photo"><Image src={image(director.image)} alt={`${director.name}, ${director.role}`} fill sizes={compact ? "220px" : "(max-width: 760px) 90vw, 35vw"}/></div><div className="director-copy"><p className="eyebrow">{director.role}</p><h3>{director.name}</h3><p>{director.bio}</p><p>Her people-first leadership philosophy sets the tone for disciplined finance, safe operations and a culture where technical excellence is rewarded.</p><span className="director-credentials">MBA &middot; CPA (K)</span></div></article>
    <div className="company-team-grid">{team.slice(1).map((member, index) => <article className="company-person" key={member.name}><div className="company-person-photo"><Image src={image(member.image)} alt={`${member.name}, ${member.role}`} fill sizes={compact ? "96px" : "(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 23vw"}/></div><div className="company-person-copy">{compact && <span className="person-index">0{index + 2}</span>}<h3>{member.name}</h3><p className="company-person-role">{member.role}</p><p>{member.bio}</p></div></article>)}</div>
  </div></section>;
}
