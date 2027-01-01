import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useStore } from '../lib/store';
import { ProjectCard, ProjectVisual, SectionHead } from '../components/bits';
import type { Category } from '../lib/types';

const filters: Array<'All' | Category> = ['All', 'Websites', 'Data Analysis', 'Graphic Design'];

export function Work() {
  const { projects } = useStore();
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  return (
    <section className="section">
      <SectionHead kicker="Portfolio" title="My past work & demo websites"
        sub="Filter by skill. Live projects open directly; demos are labelled — request a walkthrough and I will show you inside, including the owner backend." />
      <div className="filter-row" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} className={'filter' + (filter === f ? ' active' : '')} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid-3">
        {shown.map((p) => <ProjectCard key={p.id} p={p} />)}
      </div>
      {shown.length === 0 && <p className="center">No projects in this category yet.</p>}
    </section>
  );
}

export function ProjectDetail() {
  const { id } = useParams();
  const { projects } = useStore();
  const p = projects.find((x) => x.id === id);
  if (!p) {
    return (
      <section className="section center">
        <h1>Project not found</h1>
        <Link className="btn" to="/work">Back to work</Link>
      </section>
    );
  }
  const related = projects.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  return (
    <section className="section">
      <Link to="/work" className="back-link">← All work</Link>
      <div className="detail-grid">
        <ProjectVisual p={p} tall />
        <div>
          <div className="row-between">
            <span className="chip">{p.category}</span>
            <span className={'status ' + p.status.toLowerCase()}>{p.status}</span>
          </div>
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
          <p>{p.description}</p>
          <div className="tags">
            {p.tags.split(',').map((t) => <span key={t}>{t.trim()}</span>)}
          </div>
          <div className="cta-row">
            {p.link_url ? (
              <a className="btn" href={p.link_url} target="_blank" rel="noreferrer">Open it live</a>
            ) : (
              <Link className="btn" to={`/order?project=${encodeURIComponent(p.title)}`}>Request a demo</Link>
            )}
            <Link className="btn ghost" to={`/order?project=${encodeURIComponent(p.title)}`}>
              I want one like this
            </Link>
          </div>
          {p.status === 'Demo' && (
            <p className="note">This is a demo build with sample content, ready to rebrand
              for a real business with their name, products and prices.</p>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <>
          <SectionHead kicker="More like this" title="Related work" />
          <div className="grid-3">{related.map((r) => <ProjectCard key={r.id} p={r} />)}</div>
        </>
      )}
    </section>
  );
}
