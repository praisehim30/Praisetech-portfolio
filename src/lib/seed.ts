import type { Pkg, Post, Project, Service, Settings, Tool } from './types';

export const uid = () =>
  Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

export const orderRef = () =>
  'PT-' + Math.random().toString(36).slice(2, 7).toUpperCase();

export const naira = (n: number) => '₦' + n.toLocaleString('en-NG');

export const seedSettings: Settings = {
  id: 1,
  name: 'Praisetech',
  role: 'Website Designer & Developer',
  headline: 'I build websites that win customers',
  intro:
    "I'm Praisetech, a Nigeria-based website designer and developer. I build complete business websites — CMS sites you can update yourself, e-commerce stores and blogs — and I also help with data analysis and brand design. Every demo below is real work you can open, test and order your own version of.",
  photo_url: '/praisetech.jpg',
  phone: '+234 704 841 6987',
  whatsapp: '2347048416987',
  email: '',
  location: 'Nigeria',
  linkedin: 'https://www.linkedin.com/in/praisehim',
  github: 'https://github.com/praisehim30',
  tiktok: 'https://www.tiktok.com/@praisetechhub',
  substack: 'https://substack.com/@praisehimotun',
};

export const seedProjects: Project[] = [
  {
    id: 'praisetech-coffee', title: 'Praisetech Coffee', category: 'Websites',
    summary: '3D animated café website with online menu, cart, pickup ordering and table booking.',
    description: 'A five-page café website demo (Home, Products, Facility, Reviews, Visit & Order) with an interactive 3D hero, searchable menu with prices, cart and pickup checkout with order references, table reservations, customer reviews held for owner approval, and an owner backend behind a username-and-password sign-in. Live now — open it and place a test order. This is the exact package a café or restaurant client gets, rebranded with their name, menu and photos.',
    tags: '3D animation, E-commerce, Owner backend, React',
    status: 'Live', link_url: 'https://praisetech-coffee.netlify.app/',
    image_url: '/covers/praisetech-coffee.svg', accent: '#3b2314', featured: true, published: true, sort_order: 1,
  },
  {
    id: 'praisetech-solar', title: 'Praisetech Solar', category: 'Websites',
    summary: 'Solar company website with shop, nationwide coverage checker and load calculator.',
    description: 'A solar panel company demo built the way real Nigerian solar sellers work: kits, panels, inverters and batteries with upfront and pay-small-small pricing, cart and ordering, a coverage checker for all 36 states + FCT across the six regions, distributor applications, an appliance load calculator that recommends a system size, installation booking, and an owner backend for orders, partners and prices.',
    tags: 'E-commerce, Calculator, Nationwide distribution, Owner backend',
    status: 'Demo', link_url: '', image_url: '/covers/praisetech-solar.svg', accent: '#123d2c',
    featured: true, published: true, sort_order: 2,
  },
  {
    id: 'property-platform', title: 'Apartment & Property Platform', category: 'Websites',
    summary: 'Property listing platform with search, detail pages, adverts and a page-builder backend.',
    description: 'A full apartment, house and land listing platform: hero slider, searchable listings with photos and price-first cards, a detail page per property, reviews and testimonials, homepage adverts plus a pop-up advert, and an owner backend with username-and-password login where the owner adds listings, approves adverts and reviews, and edits pages with WordPress/Elementor-style content blocks — no developer needed for routine changes.',
    tags: 'Listings, CMS, Page builder, Adverts',
    status: 'Demo', link_url: '', image_url: '/covers/property-platform.svg', accent: '#1d3557',
    featured: true, published: true, sort_order: 3,
  },
  {
    id: 'ember-palm', title: 'Ember & Palm — Restaurant + AI Host', category: 'Websites',
    summary: 'Restaurant website with Ada, an AI host who answers menu questions and takes bookings.',
    description: 'A Lekki Nigerian kitchen demo pairing a restaurant website with an AI host: Ada answers menu, price and delivery questions in chat and takes table bookings, so the restaurant never misses an enquiry after hours. Part of my website + AI chatbot package for small businesses.',
    tags: 'AI chatbot, Restaurant, Bookings',
    status: 'Demo', link_url: '', image_url: '/covers/ember-palm.svg', accent: '#7a2e1d',
    featured: false, published: true, sort_order: 4,
  },
  {
    id: 'praisetech-museum', title: 'Praisetech Museum', category: 'Websites',
    summary: 'Museum website build from my GitHub portfolio.',
    description: 'A museum-style website from my GitHub portfolio — galleries, exhibits and visitor information presented like a real cultural institution site. See the code and my other builds on GitHub.',
    tags: 'Website, Gallery, GitHub',
    status: 'Live', link_url: 'https://github.com/praisehim30',
    image_url: '/covers/praisetech-museum.svg', accent: '#4a3b63', featured: false, published: true, sort_order: 5,
  },
  {
    id: 'edumesh-ai', title: 'EduMesh AI', category: 'Websites',
    summary: 'Education + AI web project from my GitHub portfolio.',
    description: 'An education-focused AI web project from my GitHub portfolio, exploring how AI tools can support learning. See the code and my other builds on GitHub.',
    tags: 'AI, Education, GitHub',
    status: 'Live', link_url: 'https://github.com/praisehim30',
    image_url: '/covers/edumesh-ai.svg', accent: '#0f5e68', featured: false, published: true, sort_order: 6,
  },
  {
    id: 'website-intake', title: 'Website Intake System', category: 'Websites',
    summary: 'Client intake website that collects project briefs before a build starts.',
    description: 'A client intake website that collects everything needed before a website build — business details, pages, content and photos — in one guided form, so projects start with the right information instead of scattered chat messages.',
    tags: 'Forms, Client onboarding, GitHub',
    status: 'Live', link_url: 'https://github.com/praisehim30',
    image_url: '/covers/website-intake.svg', accent: '#5c4a1f', featured: false, published: true, sort_order: 7,
  },
  {
    id: 'student-mental-health', title: 'Student Social Media & Mental Health Analysis', category: 'Data Analysis',
    summary: 'Analysis of 4,998 students across 111 countries: social media use and mental-health indicators.',
    description: 'A full data analysis project covering 4,998 students in 111 countries — data cleaning, exploratory analysis, methodology, findings and discussion, with clear insights on how social media habits relate to mental-health indicators. The same report structure I deliver for client and academic data work.',
    tags: 'Data cleaning, Report writing, Insights',
    status: 'Demo', link_url: '', image_url: '/covers/student-mental-health.svg', accent: '#14532d',
    featured: true, published: true, sort_order: 8,
  },
  {
    id: 'maharashtra-vehicles', title: 'Maharashtra Vehicle Population Analysis', category: 'Data Analysis',
    summary: 'Power BI dashboard and Excel analysis of vehicle population trends.',
    description: 'A Power BI dashboard with supporting Excel analysis and a written report on vehicle population patterns in Maharashtra — interactive visuals, trend breakdowns and data insights a decision-maker can act on.',
    tags: 'Power BI, Excel, Dashboard',
    status: 'Demo', link_url: '', image_url: '/covers/maharashtra-vehicles.svg', accent: '#7c4a12',
    featured: false, published: true, sort_order: 9,
  },
  {
    id: 'brand-design', title: 'Brand & Promo Design', category: 'Graphic Design',
    summary: 'Brand design, flyers and promo visuals — see 36 videos on TikTok @praisetechhub.',
    description: 'Brand identity, promotional flyers, social media designs and short promo videos for businesses. My TikTok, @praisetechhub (Praisetech Creative Hub), carries the design and video work — open it to see the style before you order.',
    tags: 'Brand identity, Flyers, Promo video',
    status: 'Live', link_url: 'https://www.tiktok.com/@praisetechhub',
    image_url: '/covers/brand-design.svg', accent: '#8a2d4b', featured: false, published: true, sort_order: 10,
  },
];

export const seedPackages: Pkg[] = [
  {
    id: 'starter-website', name: 'Starter Website', service: 'Website Design',
    price_from: 150000, period: 'one-time',
    blurb: 'A professional online presence for a small business getting started.',
    features: 'Up to 5 pages (Home, About, Services, Gallery, Contact)\nMobile-friendly design\nWhatsApp chat button\nContact / enquiry form\nBasic Google setup (title, description, map)\n1 revision round',
    highlighted: false, sort_order: 1,
  },
  {
    id: 'business-website', name: 'Business Website', service: 'Website Design',
    price_from: 250000, period: 'one-time',
    blurb: 'The full package most businesses need — like the coffee and solar demos.',
    features: 'Everything in Starter\nOnline ordering or booking system\nOwner backend — update content, prices and photos yourself\nReviews with approval\nBlog section\nLink-preview image for WhatsApp/Facebook sharing\n2 revision rounds',
    highlighted: true, sort_order: 2,
  },
  {
    id: 'ecommerce-custom', name: 'E-commerce / Custom', service: 'Website Design',
    price_from: 450000, period: 'one-time',
    blurb: 'A complete online store or custom platform built around your business.',
    features: 'Everything in Business\nProduct catalogue with cart and checkout\nCustomer orders dashboard\nCustom features (calculator, coverage checker, AI chatbot…)\nStaff/owner accounts\nPriority support during launch',
    highlighted: false, sort_order: 3,
  },
  {
    id: 'data-analysis', name: 'Data Analysis', service: 'Data Analysis',
    price_from: 80000, period: 'per project',
    blurb: 'Cleaning, analysis, dashboards and a clear written report.',
    features: 'Data cleaning and preparation\nAnalysis with methodology, findings and discussion\nPower BI / Excel dashboard\nInsights and recommendations',
    highlighted: false, sort_order: 4,
  },
  {
    id: 'brand-design-pkg', name: 'Brand & Graphic Design', service: 'Graphic Design',
    price_from: 50000, period: 'per project',
    blurb: 'Logo, brand identity, flyers and social media designs.',
    features: 'Logo and brand identity\nFlyers and promo designs\nSocial media design pack\nSource files included',
    highlighted: false, sort_order: 5,
  },
];

export const seedServices: Service[] = [
  {
    id: 'website-design', title: 'Website Design & Development', icon: 'WEB',
    summary: 'Complete websites for businesses — designed to look professional and turn visitors into customers. This is my main focus.',
    items: 'Business & CMS websites you can update yourself\nE-commerce stores with ordering\nBlogs and landing pages\nWebsite + AI chatbot packages\nOwner backend with secure login',
    sort_order: 1,
  },
  {
    id: 'data-analysis-svc', title: 'Data Analysis', icon: 'DATA',
    summary: 'Turn raw data into decisions — clean analysis, dashboards and reports people actually understand.',
    items: 'Data cleaning and preparation\nReports: methodology, findings, discussion\nPower BI dashboards\nExcel analysis and insights',
    sort_order: 2,
  },
  {
    id: 'graphic-design-svc', title: 'Graphic & Brand Design', icon: 'ART',
    summary: 'Brand design and promo visuals that make a small business look established.',
    items: 'Logo and brand identity\nFlyers and promo designs\nSocial media designs\nShort promo videos',
    sort_order: 3,
  },
];

export const seedTools: Tool[] = [
  { id: 'laravel', name: 'Laravel', level: 85, sort_order: 1 },
  { id: 'react', name: 'React + TypeScript', level: 85, sort_order: 2 },
  { id: 'wordpress', name: 'WordPress / CMS', level: 80, sort_order: 3 },
  { id: 'powerbi', name: 'Power BI', level: 80, sort_order: 4 },
  { id: 'excel', name: 'Excel', level: 85, sort_order: 5 },
  { id: 'figma', name: 'Figma', level: 75, sort_order: 6 },
  { id: 'canva', name: 'Canva / Photoshop', level: 85, sort_order: 7 },
  { id: 'supabase', name: 'Supabase / MySQL', level: 75, sort_order: 8 },
];

export const seedPosts: Post[] = [
  {
    id: 'why-nigerian-business-website', slug: 'why-every-nigerian-business-needs-a-website',
    title: 'Why Every Nigerian Business Needs a Website in 2027',
    excerpt: 'Customers now check you online before they call. Here is what a proper website does that a WhatsApp status alone cannot.',
    category: 'Business', cover_url: '/covers/blog-nigerian-business.svg', accent: '#123d2c', status: 'published',
    published_at: '2027-01-01',
    body: `Before a customer calls you, they search for you. If all they find is a WhatsApp number and a few status posts, you look smaller than you are — and the competitor with a proper website wins the job.

## What a website does for you
A website works while you sleep. It shows your products or services with prices, answers the questions customers always ask, and lets people order or book without waiting for you to reply. When you share the link on WhatsApp or Facebook, it carries your picture and headline with it, so every share looks like an advert.

## You stay in control
The websites I build come with an owner backend: you sign in with your own username and password and update prices, photos, products and blog posts yourself. No paying a developer for every small change.

## Start where you are
You do not need the biggest package to start. A clean five-page business website already puts you ahead of most competitors in your area — and it can grow into ordering, booking and a full store as the business grows.`,
  },
  {
    id: 'solar-company-website', slug: 'what-a-solar-company-website-should-have',
    title: 'What a Solar Company Website Should Have',
    excerpt: 'Kits with honest pricing, a coverage checker, a load calculator — the features that turn solar enquiries into orders.',
    category: 'Websites', cover_url: '/covers/blog-solar-website.svg', accent: '#7c4a12', status: 'published',
    published_at: '2027-01-01',
    body: `Solar is a trust purchase. The customer is spending serious money on something they cannot test in the shop, so the website has to answer their fears before they ever call.

## Show what it can power
A panel wattage means nothing to most buyers. "Powers your fridge, TV, fans and lights" means everything. Every kit on the site should list the appliances it runs, the upfront price, and the pay-small-small option side by side.

## Prove you can reach them
Distribution is the second fear: "Will they deliver to my state? Who installs it?" A coverage checker — pick your state, see your region, delivery time and nearest hub — answers that in five seconds.

## Help them size it right
A load calculator where customers tick their appliances and get a recommended system size turns confusion into a quote request. I built all of this into my Praisetech Solar demo — ask me for a walkthrough, or order your own version.`,
  },
  {
    id: 'built-3d-coffee-website', slug: 'how-i-built-a-3d-coffee-shop-website',
    title: 'How I Built a 3D Coffee Shop Website',
    excerpt: 'An animated 3D hero, online ordering, table booking and an owner dashboard — the story behind the Praisetech Coffee demo.',
    category: 'Behind the build', cover_url: '/covers/blog-3d-coffee.svg', accent: '#3b2314', status: 'published',
    published_at: '2027-01-01',
    body: `Praisetech Coffee started from a single reference image: a cream café homepage with two takeaway cups and the headline "Enjoy Your Morning Coffee". The brief was simple — make it a real, professional, five-page website a café could actually run.

## The 3D hero
The homepage hero is an interactive 3D scene: branded takeaway cups rotating with floating coffee beans and steam, reacting to the mouse. It is the first thing a visitor sees, and it is what makes people stop scrolling.

## Real business features
Under the design sits a working system: a searchable menu with prices, cart and pickup checkout with order references, table reservations, customer reviews that wait for owner approval, and a backend where the owner manages orders, menu items and prices behind a secure login.

## Try it yourself
The demo is live — open it, add a latte to the cart and place a test order. If you run a café or restaurant and want your name on a site like this, that is exactly the package I sell.`,
  },
];
