import Image from 'next/image';
import { Fragment } from 'react';
import { Layers3, QrCode } from 'lucide-react';
import type { Project } from '@/data/projects';
export function ProjectArt({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.image) return <div className="project-preview screenshot"><Image src={project.image} alt={project.imageAlt || `${project.name} application screenshot`} fill sizes="(max-width: 800px) 90vw, 55vw" preload={priority}/><span className="art-caption">ACTUAL APPLICATION CAPTURE / OCT 2026</span></div>;
  const Icon = project.slug === 'securerag-qr' ? QrCode : Layers3;
  return <div className="project-preview architecture-preview" role="img" aria-label={`${project.name} architecture: ${project.architecture.join('; ')}. Source-based diagram, not a product screenshot.`}>
    <span className="art-coordinate">{project.category.toUpperCase()} / SYSTEM FLOW</span><span className="diagram-title"><Icon aria-hidden="true" strokeWidth={1.2}/></span>
    <div className="diagram-flow" aria-hidden="true">{project.architecture.map((step, i) => <Fragment key={step}><div className="diagram-node"><span>{String(i + 1).padStart(2, '0')}</span>{step}</div>{i < project.architecture.length - 1 && <svg className="diagram-connector" viewBox="0 0 2 16"><path d="M1 0V16" stroke="currentColor" strokeDasharray="3 2"/></svg>}</Fragment>)}</div>
    <span className="art-caption">SOURCE-BASED ARCHITECTURE / NOT A PRODUCT SCREENSHOT</span>
  </div>;
}
