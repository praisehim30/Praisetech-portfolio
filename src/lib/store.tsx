import {
  createContext, useCallback, useContext, useEffect, useState, type ReactNode,
} from 'react';
import { supabase, isDemoMode } from './supabase';
import {
  orderRef, seedPackages, seedPosts, seedProjects, seedServices, seedSettings, seedTools, uid,
} from './seed';
import type {
  OrderEnquiry, Pkg, Post, Project, Service, Settings, Testimonial, Tool,
} from './types';

export type TableName =
  | 'projects' | 'posts' | 'packages' | 'services' | 'tools' | 'testimonials' | 'orders';

interface Store {
  demoMode: boolean;
  loading: boolean;
  projects: Project[];
  posts: Post[]; // published, public
  packages: Pkg[];
  services: Service[];
  tools: Tool[];
  testimonials: Testimonial[]; // published, public
  settings: Settings;
  submitOrder: (f: Omit<OrderEnquiry, 'id' | 'reference' | 'status' | 'created_at'>) => Promise<string>;
  // admin
  isAdmin: boolean;
  adminLabel: string;
  demoHasAccount: boolean;
  demoSetup: (username: string, password: string) => Promise<void>;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  adminOrders: OrderEnquiry[];
  allPosts: Post[];
  allProjects: Project[];
  allTestimonials: Testimonial[];
  refreshAdmin: () => Promise<void>;
  saveRow: (table: TableName, row: Record<string, unknown>) => Promise<void>;
  deleteRow: (table: TableName, id: string) => Promise<void>;
  setOrderStatus: (id: string, status: 'new' | 'handled') => Promise<void>;
  saveSettings: (s: Settings) => Promise<void>;
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore outside provider');
  return s;
};

const LS = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem('ptfolio_' + key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch { return fallback; }
  },
  set(key: string, value: unknown) {
    try { localStorage.setItem('ptfolio_' + key, JSON.stringify(value)); } catch { /* private mode / quota */ }
  },
};

// Demo-only password hashing. This protects nothing real — it only stops the
// demo admin password sitting in plain text in localStorage. Real security
// comes from Supabase Auth + RLS once the backend is connected (see README).
const demoHash = (s: string) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return 'h' + h.toString(36);
};

const bySort = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [packages, setPackages] = useState<Pkg[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [tools, setTools] = useState<Tool[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<Settings>(seedSettings);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLabel, setAdminLabel] = useState('');
  const [adminOrders, setAdminOrders] = useState<OrderEnquiry[]>([]);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [allTestimonials, setAllTestimonials] = useState<Testimonial[]>([]);
  const [demoHasAccount, setDemoHasAccount] = useState(
    () => !!LS.get<{ username: string } | null>('admin_account', null),
  );

  const loadPublic = useCallback(async () => {
    if (isDemoMode || !supabase) {
      setProjects(LS.get('projects', seedProjects).filter((p) => p.published).sort(bySort));
      setPosts(LS.get('posts', seedPosts).filter((p) => p.status === 'published'));
      setPackages(LS.get('packages', seedPackages).sort(bySort));
      setServices(LS.get('services', seedServices).sort(bySort));
      setTools(LS.get('tools', seedTools).sort(bySort));
      setTestimonials(LS.get<Testimonial[]>('testimonials', []).filter((t) => t.published));
      setSettings(LS.get('settings', seedSettings));
      setLoading(false);
      return;
    }
    const [pr, po, pk, sv, tl, te, st] = await Promise.all([
      supabase.from('projects').select('*').eq('published', true).order('sort_order'),
      supabase.from('posts').select('*').eq('status', 'published').order('published_at', { ascending: false }),
      supabase.from('packages').select('*').order('sort_order'),
      supabase.from('services').select('*').order('sort_order'),
      supabase.from('tools').select('*').order('sort_order'),
      supabase.from('testimonials').select('*').eq('published', true),
      supabase.from('settings').select('*').eq('id', 1).maybeSingle(),
    ]);
    if (pr.data) setProjects(pr.data as Project[]);
    if (po.data) setPosts(po.data as Post[]);
    if (pk.data) setPackages(pk.data as Pkg[]);
    if (sv.data) setServices(sv.data as Service[]);
    if (tl.data) setTools(tl.data as Tool[]);
    if (te.data) setTestimonials(te.data as Testimonial[]);
    if (st.data) setSettings(st.data as Settings);
    setLoading(false);
  }, []);

  useEffect(() => { loadPublic(); }, [loadPublic]);

  // Restore a Supabase session (real backend mode only).
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setIsAdmin(true);
        setAdminLabel(data.session.user.email || 'Owner');
      }
    });
  }, []);

  const refreshAdmin = useCallback(async () => {
    if (isDemoMode || !supabase) {
      setAdminOrders(LS.get<OrderEnquiry[]>('orders', []));
      setAllPosts(LS.get('posts', seedPosts));
      setAllProjects(LS.get('projects', seedProjects).sort(bySort));
      setAllTestimonials(LS.get<Testimonial[]>('testimonials', []));
      return;
    }
    const [o, po, pr, te] = await Promise.all([
      supabase.from('orders').select('*').order('created_at', { ascending: false }),
      supabase.from('posts').select('*').order('published_at', { ascending: false }),
      supabase.from('projects').select('*').order('sort_order'),
      supabase.from('testimonials').select('*'),
    ]);
    if (o.data) setAdminOrders(o.data as OrderEnquiry[]);
    if (po.data) setAllPosts(po.data as Post[]);
    if (pr.data) setAllProjects(pr.data as Project[]);
    if (te.data) setAllTestimonials(te.data as Testimonial[]);
  }, []);

  useEffect(() => { if (isAdmin) refreshAdmin(); }, [isAdmin, refreshAdmin]);

  const submitOrder: Store['submitOrder'] = async (f) => {
    const reference = orderRef();
    const row: OrderEnquiry = {
      ...f, id: uid(), reference, status: 'new', created_at: new Date().toISOString(),
    };
    if (isDemoMode || !supabase) {
      const all = LS.get<OrderEnquiry[]>('orders', []);
      LS.set('orders', [row, ...all]);
      return reference;
    }
    const { error } = await supabase.from('orders').insert(row);
    if (error) throw new Error(error.message);
    return reference;
  };

  const demoSetup = async (username: string, password: string) => {
    if (!isDemoMode) throw new Error('Demo setup is only for demo mode.');
    if (LS.get('admin_account', null)) throw new Error('An owner account already exists in this browser. Sign in instead.');
    LS.set('admin_account', { username: username.trim(), pass: demoHash(password) });
    setDemoHasAccount(true);
    setIsAdmin(true);
    setAdminLabel(username.trim());
  };

  const login = async (identifier: string, password: string) => {
    if (isDemoMode || !supabase) {
      const acct = LS.get<{ username: string; pass: string } | null>('admin_account', null);
      if (!acct) throw new Error('No owner account yet in this browser — create one first.');
      if (acct.username.toLowerCase() !== identifier.trim().toLowerCase() || acct.pass !== demoHash(password)) {
        throw new Error('Wrong username or password.');
      }
      setIsAdmin(true);
      setAdminLabel(acct.username);
      return;
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: identifier.trim(), password,
    });
    if (error) throw new Error(error.message);
    setIsAdmin(true);
    setAdminLabel(data.user?.email || 'Owner');
  };

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAdmin(false);
    setAdminLabel('');
  };

  const saveRow: Store['saveRow'] = async (table, row) => {
    if (isDemoMode || !supabase) {
      const seeds: Record<string, unknown[]> = {
        projects: seedProjects, posts: seedPosts, packages: seedPackages,
        services: seedServices, tools: seedTools, testimonials: [], orders: [],
      };
      const all = LS.get<Record<string, unknown>[]>(table, seeds[table] as Record<string, unknown>[]);
      const idx = all.findIndex((r) => r.id === row.id);
      if (idx >= 0) all[idx] = { ...all[idx], ...row }; else all.push(row);
      LS.set(table, all);
    } else {
      const { error } = await supabase.from(table).upsert(row);
      if (error) throw new Error(error.message);
    }
    await loadPublic();
    await refreshAdmin();
  };

  const deleteRow: Store['deleteRow'] = async (table, id) => {
    if (isDemoMode || !supabase) {
      const seeds: Record<string, unknown[]> = {
        projects: seedProjects, posts: seedPosts, packages: seedPackages,
        services: seedServices, tools: seedTools, testimonials: [], orders: [],
      };
      const all = LS.get<Record<string, unknown>[]>(table, seeds[table] as Record<string, unknown>[]);
      LS.set(table, all.filter((r) => r.id !== id));
    } else {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw new Error(error.message);
    }
    await loadPublic();
    await refreshAdmin();
  };

  const setOrderStatus: Store['setOrderStatus'] = async (id, status) => {
    if (isDemoMode || !supabase) {
      const all = LS.get<OrderEnquiry[]>('orders', []);
      LS.set('orders', all.map((o) => (o.id === id ? { ...o, status } : o)));
    } else {
      const { error } = await supabase.from('orders').update({ status }).eq('id', id);
      if (error) throw new Error(error.message);
    }
    await refreshAdmin();
  };

  const saveSettings = async (s: Settings) => {
    if (isDemoMode || !supabase) {
      LS.set('settings', s);
      setSettings(s);
      return;
    }
    const { error } = await supabase.from('settings').upsert(s);
    if (error) throw new Error(error.message);
    await loadPublic();
  };

  return (
    <Ctx.Provider value={{
      demoMode: isDemoMode, loading, projects, posts, packages, services, tools,
      testimonials, settings, submitOrder, isAdmin, adminLabel, demoHasAccount,
      demoSetup, login, logout, adminOrders, allPosts, allProjects, allTestimonials,
      refreshAdmin, saveRow, deleteRow, setOrderStatus, saveSettings,
    }}>
      {children}
    </Ctx.Provider>
  );
}
