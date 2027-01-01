import { Link } from 'react-router-dom';
import type { Pkg, Post, Project } from '../lib/types';
import { naira } from '../lib/seed';
import { useStore } from '../lib/store';
import { postCover, projectCover } from '../lib/covers';

export function ProjectVisual({ p, tall }: { p: Project; tall?: boolean }) {
  const src = projectCover(p);
  if (src) {
    return (
      <div className={'visual' + (tall ? ' tall' : '')}>
        <img src={src} alt={p.title} loading="lazy" />
      </div>
    );
  }
  return (
    <div className={'visual panel' + (tall ? ' tall' : '')} style={{ background: p.accent }}>
      <div className="panel-body center">
        <div className="panel-mark">{p.title.charAt(0)}</div>
        <div className="panel-kicker">{p.category}</div>
        <div className="panel-title">{p.title}</div>
      </div>
    </div>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card project-card">
      <ProjectVisual p={p} />
      <div className="card-body">
        <div className="row-between">
          <span className="chip">{p.category}</span>
          <span className={'status ' + p.status.toLowerCase()}>{p.status}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <div className="tags">
          {p.tags.split(',').map((t) => <span key={t}>{t.trim()}</span>)}
        </div>
        <div className="card-actions">
          <Link className="btn small ghost" to={`/work/${p.id}`}>View details</Link>
          {p.link_url ? (
            <a className="btn small" href={p.link_url} target="_blank" rel="noreferrer">
              {p.category === 'Websites' && p.status === 'Live' ? 'Open live site' : 'View work'}
            </a>
          ) : (
            <Link className="btn small" to={`/order?project=${encodeURIComponent(p.title)}`}>
              Request a demo
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function PackageCard({ pkg }: { pkg: Pkg }) {
  return (
    <article className={'card package-card' + (pkg.highlighted ? ' highlighted' : '')}>
      {pkg.highlighted && <div className="popular">Most popular</div>}
      <div className="chip">{pkg.service}</div>
      <h3>{pkg.name}</h3>
      <p>{pkg.blurb}</p>
      <div className="price">
        <span className="from">from</span> {naira(pkg.price_from)}
        <span className="period"> / {pkg.period}</span>
      </div>
      <ul className="features">
        {pkg.features.split('\n').filter(Boolean).map((f) => <li key={f}>{f}</li>)}
      </ul>
      <Link
        className={'btn block' + (pkg.highlighted ? '' : ' ghost')}
        to={`/order?package=${encodeURIComponent(pkg.name)}&service=${encodeURIComponent(pkg.service)}`}
      >
        Order this package
      </Link>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  const src = postCover(post);
  return (
    <article className="card post-card">
      {src ? (
        <div className="visual"><img src={src} alt={post.title} loading="lazy" /></div>
      ) : (
        <div className="visual panel" style={{ background: post.accent }}>
          <div className="panel-body center">
            <div className="panel-mark">{post.title.charAt(0)}</div>
            <div className="panel-kicker">{post.category}</div>
            <div className="panel-title small">{post.title}</div>
          </div>
        </div>
      )}
      <div className="card-body">
        <div className="row-between">
          <span className="chip">{post.category}</span>
          <time>{new Date(post.published_at + 'T00:00:00').toLocaleDateString('en-GB', {
            day: 'numeric', month: 'short', year: 'numeric',
          })}</time>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <Link className="btn small ghost card-cta" to={`/blog/${post.slug}`}>Read article</Link>
      </div>
    </article>
  );
}

export function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="section-head">
      <div className="kicker">{kicker}</div>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function WhatsAppButton({ label = 'Chat on WhatsApp' }: { label?: string }) {
  const { settings } = useStore();
  return (
    <a
      className="btn whatsapp"
      href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent('Hello Praisetech, I saw your portfolio and I want a website.')}`}
      target="_blank" rel="noreferrer"
    >
      {label}
    </a>
  );
}
