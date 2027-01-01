import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../lib/store';
import { SectionHead, WhatsAppButton } from '../components/bits';

export default function Order() {
  const { packages, settings, submitOrder, demoMode } = useStore();
  const [params] = useSearchParams();
  const project = params.get('project') || '';
  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    service: params.get('service') || 'Website Design',
    package_name: params.get('package') || '',
    budget: '', timeline: '',
    message: project ? `Hello Praisetech, I saw "${project}" in your portfolio and I want one like it. ` : '',
  });
  const [ref, setRef] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setError('');
    try {
      setRef(await submitOrder(form));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send. Please try WhatsApp instead.');
    } finally { setBusy(false); }
  };

  if (ref) {
    return (
      <section className="section center narrow">
        <div className="success-badge">✓</div>
        <h1>Order received</h1>
        <p>Thank you, {form.name.split(' ')[0]}. Your reference is <strong>{ref}</strong>.</p>
        <p>
          I will reply on {form.phone} with your quote and next steps. Want a faster reply?
          Send the reference on WhatsApp.
        </p>
        {demoMode && (
          <p className="note">Demo mode note: this order was saved in this browser only.
            On the live site with Supabase connected, orders land in the owner backend.</p>
        )}
        <div className="cta-row center">
          <a className="btn whatsapp" target="_blank" rel="noreferrer"
            href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(`Hello Praisetech, I just placed an order on your website. My reference is ${ref}.`)}`}>
            Send reference on WhatsApp
          </a>
          <Link className="btn ghost" to="/work">Back to my work</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section narrow">
      <SectionHead kicker="Order a project" title="Tell me what you want to build"
        sub="Fill this in and I will reply with a quote and timeline. No payment now — we agree the scope and price first." />
      <form className="form card" onSubmit={submit}>
        <label>Your name *
          <input required value={form.name} onChange={set('name')} placeholder="e.g. Adaeze Okafor" />
        </label>
        <div className="form-2">
          <label>Phone / WhatsApp *
            <input required value={form.phone} onChange={set('phone')} placeholder="0803 000 0000" />
          </label>
          <label>Email
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" />
          </label>
        </div>
        <div className="form-2">
          <label>Service *
            <select value={form.service} onChange={set('service')}>
              <option>Website Design</option>
              <option>Data Analysis</option>
              <option>Graphic Design</option>
              <option>Website + Data / Design bundle</option>
            </select>
          </label>
          <label>Package
            <select value={form.package_name} onChange={set('package_name')}>
              <option value="">Not sure yet</option>
              {packages.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
            </select>
          </label>
        </div>
        <div className="form-2">
          <label>Budget range
            <select value={form.budget} onChange={set('budget')}>
              <option value="">Prefer to discuss</option>
              <option>Under ₦150,000</option>
              <option>₦150,000 – ₦250,000</option>
              <option>₦250,000 – ₦450,000</option>
              <option>Above ₦450,000</option>
            </select>
          </label>
          <label>Timeline
            <select value={form.timeline} onChange={set('timeline')}>
              <option value="">Flexible</option>
              <option>As soon as possible</option>
              <option>Within 2 weeks</option>
              <option>Within a month</option>
              <option>Just planning ahead</option>
            </select>
          </label>
        </div>
        <label>About your project *
          <textarea required rows={5} value={form.message} onChange={set('message')}
            placeholder="What does your business do? What should the website do for you — sell products, take bookings, show your work?" />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn block" disabled={busy}>{busy ? 'Sending…' : 'Send order request'}</button>
        <p className="note center">Prefer chat? <WhatsAppButton label={`WhatsApp ${settings.phone}`} /></p>
      </form>
    </section>
  );
}
