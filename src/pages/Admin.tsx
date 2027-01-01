import { useState, type FormEvent } from 'react';
import { useStore, type TableName } from '../lib/store';
import { naira, uid } from '../lib/seed';
import type { Settings } from '../lib/types';

type FieldType = 'text' | 'textarea' | 'number' | 'checkbox' | 'select' | 'image' | 'date';
interface Field { key: string; label: string; type?: FieldType; options?: string[]; hint?: string }

const FIELDS: Record<string, Field[]> = {
  projects: [
    { key: 'title', label: 'Title' },
    { key: 'category', label: 'Category', type: 'select', options: ['Websites', 'Data Analysis', 'Graphic Design'] },
    { key: 'summary', label: 'Summary (card)', type: 'textarea' },
    { key: 'description', label: 'Full description', type: 'textarea' },
    { key: 'tags', label: 'Tags (comma separated)' },
    { key: 'status', label: 'Status', type: 'select', options: ['Live', 'Demo'] },
    { key: 'link_url', label: 'Live link (leave empty = Request a demo)' },
    { key: 'image_url', label: 'Picture', type: 'image', hint: 'Upload or paste an image URL. Empty = designed cover.' },
    { key: 'accent', label: 'Panel colour (hex)' },
    { key: 'featured', label: 'Featured on homepage', type: 'checkbox' },
    { key: 'published', label: 'Published', type: 'checkbox' },
    { key: 'sort_order', label: 'Sort order', type: 'number' },
  ],
  posts: [
    { key: 'title', label: 'Title' },
    { key: 'slug', label: 'Slug (URL, lowercase-with-dashes)' },
    { key: 'excerpt', label: 'Excerpt', type: 'textarea' },
    { key: 'body', label: 'Article body', type: 'textarea', hint: 'Blank line = new paragraph. Start a line with ## for a heading.' },
    { key: 'category', label: 'Category' },
    { key: 'cover_url', label: 'Cover picture', type: 'image', hint: 'Upload or paste an image URL.' },
    { key: 'accent', label: 'Panel colour (hex)' },
    { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
    { key: 'published_at', label: 'Date', type: 'date' },
  ],
  packages: [
    { key: 'name', label: 'Package name' },
    { key: 'service', label: 'Service', type: 'select', options: ['Website Design', 'Data Analysis', 'Graphic Design'] },
    { key: 'price_from', label: 'Starting price (₦)', type: 'number', hint: 'This is the price shown on the Pricing page.' },
    { key: 'period', label: 'Period (e.g. one-time, per project)' },
    { key: 'blurb', label: 'Short description', type: 'textarea' },
    { key: 'features', label: 'Features (one per line)', type: 'textarea' },
    { key: 'highlighted', label: 'Highlighted / most popular', type: 'checkbox' },
    { key: 'sort_order', label: 'Sort order', type: 'number' },
  ],
  services: [
    { key: 'title', label: 'Title' },
    { key: 'icon', label: 'Badge letters (e.g. WEB)' },
    { key: 'summary', label: 'Summary', type: 'textarea' },
    { key: 'items', label: 'Items (one per line)', type: 'textarea' },
    { key: 'sort_order', label: 'Sort order', type: 'number' },
  ],
  tools: [
    { key: 'name', label: 'Tool / skill' },
    { key: 'level', label: 'Level % (0–100)', type: 'number' },
    { key: 'sort_order', label: 'Sort order', type: 'number' },
  ],
  testimonials: [
    { key: 'name', label: 'Client name' },
    { key: 'role', label: 'Role / business' },
    { key: 'quote', label: 'Quote', type: 'textarea' },
    { key: 'published', label: 'Published', type: 'checkbox' },
  ],
};

const TEMPLATES: Record<string, Record<string, unknown>> = {
  projects: { title: 'New project', category: 'Websites', summary: '', description: '', tags: '', status: 'Demo', link_url: '', image_url: '', accent: '#123d2c', featured: false, published: true, sort_order: 99 },
  posts: { title: 'New article', slug: 'new-article', excerpt: '', body: '', category: 'Business', cover_url: '', accent: '#123d2c', status: 'draft', published_at: new Date().toISOString().slice(0, 10) },
  packages: { name: 'New package', service: 'Website Design', price_from: 150000, period: 'one-time', blurb: '', features: '', highlighted: false, sort_order: 99 },
  services: { title: 'New service', icon: 'NEW', summary: '', items: '', sort_order: 99 },
  tools: { name: 'New tool', level: 70, sort_order: 99 },
  testimonials: { name: '', role: '', quote: '', published: false },
};

function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <span className="image-field">
      {value && <img src={value} alt="" className="thumb" />}
      <input value={value.startsWith('data:') ? '' : value} placeholder="Image URL (or upload below)"
        onChange={(e) => onChange(e.target.value)} />
      <input type="file" accept="image/*" onChange={(e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => onChange(String(reader.result));
        reader.readAsDataURL(file);
      }} />
    </span>
  );
}

function RowEditor({ table, row, onDone }: {
  table: TableName; row: Record<string, unknown>; onDone: () => void;
}) {
  const { saveRow, deleteRow } = useStore();
  const [draft, setDraft] = useState<Record<string, unknown>>({ ...row });
  const [msg, setMsg] = useState('');
  const fields = FIELDS[table];
  const save = async (e: FormEvent) => {
    e.preventDefault();
    try { await saveRow(table, draft); setMsg('Saved ✓'); onDone(); }
    catch (err) { setMsg(err instanceof Error ? err.message : 'Save failed'); }
  };
  return (
    <form className="form card editor" onSubmit={save}>
      {fields.map((f) => (
        <label key={f.key}>{f.label}
          {f.type === 'textarea' ? (
            <textarea rows={f.key === 'body' ? 10 : 3} value={String(draft[f.key] ?? '')}
              onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })} />
          ) : f.type === 'select' ? (
            <select value={String(draft[f.key] ?? '')}
              onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}>
              {f.options!.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === 'checkbox' ? (
            <input type="checkbox" checked={!!draft[f.key]}
              onChange={(e) => setDraft({ ...draft, [f.key]: e.target.checked })} />
          ) : f.type === 'image' ? (
            <ImageField value={String(draft[f.key] ?? '')}
              onChange={(v) => setDraft({ ...draft, [f.key]: v })} />
          ) : (
            <input type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'}
              value={String(draft[f.key] ?? '')}
              onChange={(e) => setDraft({
                ...draft,
                [f.key]: f.type === 'number' ? Number(e.target.value) : e.target.value,
              })} />
          )}
          {f.hint && <small>{f.hint}</small>}
        </label>
      ))}
      {msg && <p className="note">{msg}</p>}
      <div className="cta-row">
        <button className="btn small" type="submit">Save</button>
        <button className="btn small ghost" type="button" onClick={onDone}>Close</button>
        <button className="btn small danger" type="button" onClick={async () => {
          if (confirm('Delete this item permanently?')) { await deleteRow(table, String(row.id)); onDone(); }
        }}>Delete</button>
      </div>
    </form>
  );
}

function CrudTab({ table, rows, titleOf }: {
  table: TableName; rows: Array<Record<string, unknown>>; titleOf: (r: Record<string, unknown>) => string;
}) {
  const [editing, setEditing] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  return (
    <div>
      <div className="row-between">
        <h2>{table[0].toUpperCase() + table.slice(1)} ({rows.length})</h2>
        <button className="btn small" onClick={() => { setAdding(true); setEditing(null); }}>+ Add new</button>
      </div>
      {adding && (
        <RowEditor table={table} row={{ id: uid(), ...TEMPLATES[table] }}
          onDone={() => setAdding(false)} />
      )}
      {rows.map((r) => (
        <div key={String(r.id)}>
          <div className="admin-row">
            <span>{titleOf(r)}</span>
            <button className="btn small ghost"
              onClick={() => setEditing(editing === r.id ? null : String(r.id))}>
              {editing === r.id ? 'Close' : 'Edit'}
            </button>
          </div>
          {editing === r.id && (
            <RowEditor table={table} row={r} onDone={() => setEditing(null)} />
          )}
        </div>
      ))}
      {rows.length === 0 && <p className="note">Nothing here yet — add the first one.</p>}
    </div>
  );
}

function SettingsTab() {
  const { settings, saveSettings } = useStore();
  const [draft, setDraft] = useState<Settings>({ ...settings });
  const [msg, setMsg] = useState('');
  const fields: Array<[keyof Settings, string]> = [
    ['name', 'Name'], ['role', 'Role'], ['headline', 'Headline'], ['intro', 'Intro'],
    ['phone', 'Phone (display)'], ['whatsapp', 'WhatsApp (digits, e.g. 2347048416987)'],
    ['email', 'Email'], ['location', 'Location'], ['linkedin', 'LinkedIn URL'],
    ['github', 'GitHub URL'], ['tiktok', 'TikTok URL'], ['substack', 'Substack URL'],
  ];
  return (
    <form className="form card" onSubmit={async (e) => {
      e.preventDefault();
      try { await saveSettings(draft); setMsg('Settings saved ✓'); }
      catch (err) { setMsg(err instanceof Error ? err.message : 'Save failed'); }
    }}>
      <h2>Site settings</h2>
      <label>Your photo
        <ImageField value={draft.photo_url} onChange={(v) => setDraft({ ...draft, photo_url: v })} />
        <small>Upload a new photo or paste an image URL. Default: /praisetech.jpg</small>
      </label>
      {fields.map(([k, label]) => (
        <label key={k}>{label}
          {k === 'intro'
            ? <textarea rows={4} value={String(draft[k])}
                onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
            : <input value={String(draft[k])}
                onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />}
        </label>
      ))}
      {msg && <p className="note">{msg}</p>}
      <button className="btn">Save settings</button>
    </form>
  );
}

const TABS = ['Orders', 'Projects', 'Blog', 'Pricing', 'Services', 'Tools', 'Testimonials', 'Settings'] as const;

export default function Admin() {
  const store = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Orders');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!store.isAdmin) {
    const setup = store.demoMode && !store.demoHasAccount;
    return (
      <section className="section narrow">
        <div className="card form">
          <h1>{setup ? 'Create your owner account' : 'Owner sign in'}</h1>
          {store.demoMode ? (
            <p className="note">
              Demo mode: {setup
                ? 'create the username and password you will use for this backend. It is stored hashed in this browser only — real protection comes when Supabase is connected (see README).'
                : 'sign in with the username and password you created in this browser.'}
            </p>
          ) : (
            <p className="note">Sign in with the owner email and password you created in Supabase Auth.</p>
          )}
          <form className="form" onSubmit={async (e) => {
            e.preventDefault(); setError('');
            try {
              if (setup) await store.demoSetup(identifier, password);
              else await store.login(identifier, password);
            } catch (err) { setError(err instanceof Error ? err.message : 'Sign in failed'); }
          }}>
            <label>{store.demoMode ? 'Username' : 'Email'}
              <input required value={identifier} onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username" />
            </label>
            <label>Password
              <input required type="password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={setup ? 'new-password' : 'current-password'} />
            </label>
            {error && <p className="error">{error}</p>}
            <button className="btn block">{setup ? 'Create account & open backend' : 'Sign in'}</button>
          </form>
        </div>
      </section>
    );
  }

  const newOrders = store.adminOrders.filter((o) => o.status === 'new').length;
  return (
    <section className="section">
      <div className="row-between">
        <h1>Owner backend</h1>
        <span>Signed in as <strong>{store.adminLabel}</strong>{' '}
          <button className="btn small ghost" onClick={store.logout}>Sign out</button></span>
      </div>
      {store.demoMode && (
        <p className="note">Demo mode: everything here is saved in this browser only.
          Connect Supabase (README) so customer orders and your edits live in the real database.</p>
      )}
      <div className="filter-row">
        {TABS.map((t) => (
          <button key={t} className={'filter' + (tab === t ? ' active' : '')} onClick={() => setTab(t)}>
            {t}{t === 'Orders' && newOrders > 0 ? ` (${newOrders} new)` : ''}
          </button>
        ))}
      </div>

      {tab === 'Orders' && (
        <div>
          <h2>Project orders ({store.adminOrders.length})</h2>
          {store.adminOrders.length === 0 && <p className="note">No orders yet. They appear here when a visitor submits the order form.</p>}
          {store.adminOrders.map((o) => (
            <article key={o.id} className="card order-card">
              <div className="row-between">
                <strong>{o.reference}</strong>
                <span className={'status ' + o.status}>{o.status}</span>
              </div>
              <p><strong>{o.name}</strong> — {o.service}{o.package_name ? ` / ${o.package_name}` : ''}</p>
              <p>{o.phone}{o.email ? ` • ${o.email}` : ''}{o.budget ? ` • Budget: ${o.budget}` : ''}{o.timeline ? ` • ${o.timeline}` : ''}</p>
              <p>{o.message}</p>
              <small>{new Date(o.created_at).toLocaleString('en-GB')}</small>
              <div className="cta-row">
                <a className="btn small whatsapp" target="_blank" rel="noreferrer"
                  href={`https://wa.me/${o.phone.replace(/[^0-9]/g, '').replace(/^0/, '234')}?text=${encodeURIComponent(`Hello ${o.name.split(' ')[0]}, this is Praisetech about your order ${o.reference}.`)}`}>
                  Reply on WhatsApp
                </a>
                <button className="btn small ghost"
                  onClick={() => store.setOrderStatus(o.id, o.status === 'new' ? 'handled' : 'new')}>
                  Mark {o.status === 'new' ? 'handled' : 'new'}
                </button>
                <button className="btn small danger" onClick={async () => {
                  if (confirm('Delete this order?')) await store.deleteRow('orders', o.id);
                }}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
      {tab === 'Projects' && (
        <CrudTab table="projects" rows={store.allProjects as unknown as Array<Record<string, unknown>>}
          titleOf={(r) => `${r.title} — ${r.category} (${r.status}${r.published ? '' : ', unpublished'})`} />
      )}
      {tab === 'Blog' && (
        <CrudTab table="posts" rows={store.allPosts as unknown as Array<Record<string, unknown>>}
          titleOf={(r) => `${r.title} (${r.status})`} />
      )}
      {tab === 'Pricing' && (
        <CrudTab table="packages" rows={store.packages as unknown as Array<Record<string, unknown>>}
          titleOf={(r) => `${r.name} — from ${naira(Number(r.price_from))}`} />
      )}
      {tab === 'Services' && (
        <CrudTab table="services" rows={store.services as unknown as Array<Record<string, unknown>>}
          titleOf={(r) => String(r.title)} />
      )}
      {tab === 'Tools' && (
        <CrudTab table="tools" rows={store.tools as unknown as Array<Record<string, unknown>>}
          titleOf={(r) => `${r.name} — ${r.level}%`} />
      )}
      {tab === 'Testimonials' && (
        <CrudTab table="testimonials" rows={store.allTestimonials as unknown as Array<Record<string, unknown>>}
          titleOf={(r) => `${r.name} — ${r.role}${r.published ? '' : ' (unpublished)'}`} />
      )}
      {tab === 'Settings' && <SettingsTab />}
    </section>
  );
}
