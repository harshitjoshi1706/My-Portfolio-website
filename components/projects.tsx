'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, LayoutGroup, useReducedMotion } from 'motion/react';
import { projects, type Category } from '@/data/projects';
import { ProjectArt } from './project-art';
import { Tags, ExternalLink } from './ui';
import { DrawLine, MorphArrow, Parallax, editorialEase } from './editorial-motion';
const order = ['rag-robustness', 'securerag-qr', 'spendsmart', 'moviecorner', 'techpulse', 'buzzhub'];
export function ProjectCollection() {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const reduced = useReducedMotion();
  const visible = order.map(slug => projects.find(p => p.slug === slug)!).filter(p => filter === 'All' || p.category === filter);
  return <LayoutGroup><div className="filter-row"><div className="filters" role="group" aria-label="Filter projects by category">{(['All', 'Full-stack', 'AI & RAG', 'Research'] as const).map(category => <button aria-pressed={filter === category} onClick={() => setFilter(category)} key={category}>{category}{filter === category && <motion.span className="filter-underline" layoutId="filter-underline" transition={{ duration: reduced ? 0 : 0.3 }}/>}</button>)}</div><span className="filter-note" aria-live="polite">{visible.length} projects / source verified</span></div>
    <div className="project-list">{visible.map(p => {
      const index = order.indexOf(p.slug);
      const archive = index > 2;
      return <motion.article layout={!reduced} key={p.slug} className={`project-card ${archive ? 'archive-project' : 'feature-project'} project-${p.slug}`} transition={{ duration: 0.55, ease: editorialEase }}>
        <DrawLine/><div className="project-index"><span className="flip-number"><span>{String(index + 1).padStart(2, '0')}</span><span aria-hidden="true">↗</span></span><span>{p.category}</span></div>
        {!archive && <Link href={`/projects/${p.slug}`} className="preview-link" aria-label={`View ${p.name} case study`}><Parallax distance={12}><ProjectArt project={p}/></Parallax></Link>}
        <div className="project-body"><p className="project-kicker">{p.label}</p><h3><Link href={`/projects/${p.slug}`}>{p.name}<MorphArrow/></Link></h3><p>{archive ? p.summary : p.problem}</p>
          {!archive && <><ul className="engineering-list">{p.features.slice(0, 3).map(f => <li key={f}>{f}</li>)}</ul><Tags items={p.stack}/></>}
          <div className="card-links"><Link className="text-link" href={`/projects/${p.slug}`}>View details <MorphArrow/></Link><div>{p.repos.map(r => <ExternalLink href={r.url} className="text-link" key={r.url}>{r.label === 'Source code' ? 'GitHub' : r.label}</ExternalLink>)}{p.live && <ExternalLink href={p.live} className="text-link">Live demo</ExternalLink>}</div></div>
        </div>
      </motion.article>;
    })}</div></LayoutGroup>;
}
