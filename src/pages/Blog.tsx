import { Link, useParams } from 'react-router-dom';
import { useStore } from '../lib/store';
import { PostCard, SectionHead } from '../components/bits';
import { postCover } from '../lib/covers';

export function Blog() {
  const { posts } = useStore();
  return (
    <section className="section">
      <SectionHead kicker="Blog" title="Notes on websites, data and design" />
      <div className="grid-3">{posts.map((p) => <PostCard key={p.id} post={p} />)}</div>
      {posts.length === 0 && <p className="center">No articles published yet.</p>}
    </section>
  );
}

export function Article() {
  const { slug } = useParams();
  const { posts } = useStore();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <section className="section center">
        <h1>Article not found</h1>
        <Link className="btn" to="/blog">Back to blog</Link>
      </section>
    );
  }
  const others = posts.filter((p) => p.id !== post.id).slice(0, 3);
  return (
    <section className="section article">
      <Link to="/blog" className="back-link">← All articles</Link>
      <div className="row-between">
        <span className="chip">{post.category}</span>
        <time>{new Date(post.published_at + 'T00:00:00').toLocaleDateString('en-GB', {
          day: 'numeric', month: 'long', year: 'numeric',
        })}</time>
      </div>
      <h1>{post.title}</h1>
      <p className="lead">{post.excerpt}</p>
      {postCover(post)
        ? <img className="article-cover" src={postCover(post)} alt={post.title} />
        : <div className="article-cover panel" style={{ background: post.accent }}>
            <div className="panel-body"><div className="panel-title">{post.title}</div></div>
          </div>}
      <div className="article-body">
        {post.body.split(/\n\s*\n/).map((para, i) =>
          para.startsWith('## ')
            ? <h2 key={i}>{para.slice(3)}</h2>
            : <p key={i}>{para}</p>,
        )}
      </div>
      <div className="card cta-card">
        <h3>Want a website like the ones in my portfolio?</h3>
        <p>See the demos, check pricing, and order — or message me first with your idea.</p>
        <div className="cta-row">
          <Link className="btn" to="/order">Order a project</Link>
          <Link className="btn ghost" to="/work">View my work</Link>
        </div>
      </div>
      {others.length > 0 && (
        <>
          <SectionHead kicker="Keep reading" title="More articles" />
          <div className="grid-3">{others.map((p) => <PostCard key={p.id} post={p} />)}</div>
        </>
      )}
    </section>
  );
}
