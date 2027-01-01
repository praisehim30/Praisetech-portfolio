-- Praisetech Portfolio — starting content (same seed the demo mode uses).
-- Run AFTER schema.sql in Supabase Dashboard → SQL Editor.
-- Safe to re-run: existing rows with the same id are updated.

insert into public.settings (id, name, role, headline, intro, photo_url, phone, whatsapp, email, location, linkedin, github, tiktok, substack) values (1, 'Praisetech', 'Website Designer & Developer', 'I build websites that win customers', 'I''m Praisetech, a Nigeria-based website designer and developer. I build complete business websites — CMS sites you can update yourself, e-commerce stores and blogs — and I also help with data analysis and brand design. Every demo below is real work you can open, test and order your own version of.', '/praisetech.jpg', '+234 704 841 6987', '2347048416987', '', 'Nigeria', 'https://www.linkedin.com/in/praisehim', 'https://github.com/praisehim30', 'https://www.tiktok.com/@praisetechhub', 'https://substack.com/@praisehimotun')
on conflict (id) do update set name = excluded.name, role = excluded.role, headline = excluded.headline, intro = excluded.intro, photo_url = excluded.photo_url, phone = excluded.phone, whatsapp = excluded.whatsapp, email = excluded.email, location = excluded.location, linkedin = excluded.linkedin, github = excluded.github, tiktok = excluded.tiktok, substack = excluded.substack;

insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('praisetech-coffee', 'Praisetech Coffee', 'Websites', '3D animated café website with online menu, cart, pickup ordering and table booking.', 'A five-page café website demo (Home, Products, Facility, Reviews, Visit & Order) with an interactive 3D hero, searchable menu with prices, cart and pickup checkout with order references, table reservations, customer reviews held for owner approval, and an owner backend behind a username-and-password sign-in. Live now — open it and place a test order. This is the exact package a café or restaurant client gets, rebranded with their name, menu and photos.', '3D animation, E-commerce, Owner backend, React', 'Live', 'https://praisetech-coffee.netlify.app/', '/coffee-demo.jpg', '#3b2314', true, true, 1)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('praisetech-solar', 'Praisetech Solar', 'Websites', 'Solar company website with shop, nationwide coverage checker and load calculator.', 'A solar panel company demo built the way real Nigerian solar sellers work: kits, panels, inverters and batteries with upfront and pay-small-small pricing, cart and ordering, a coverage checker for all 36 states + FCT across the six regions, distributor applications, an appliance load calculator that recommends a system size, installation booking, and an owner backend for orders, partners and prices.', 'E-commerce, Calculator, Nationwide distribution, Owner backend', 'Demo', '', '', '#123d2c', true, true, 2)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('property-platform', 'Apartment & Property Platform', 'Websites', 'Property listing platform with search, detail pages, adverts and a page-builder backend.', 'A full apartment, house and land listing platform: hero slider, searchable listings with photos and price-first cards, a detail page per property, reviews and testimonials, homepage adverts plus a pop-up advert, and an owner backend with username-and-password login where the owner adds listings, approves adverts and reviews, and edits pages with WordPress/Elementor-style content blocks — no developer needed for routine changes.', 'Listings, CMS, Page builder, Adverts', 'Demo', '', '', '#1d3557', true, true, 3)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('ember-palm', 'Ember & Palm — Restaurant + AI Host', 'Websites', 'Restaurant website with Ada, an AI host who answers menu questions and takes bookings.', 'A Lekki Nigerian kitchen demo pairing a restaurant website with an AI host: Ada answers menu, price and delivery questions in chat and takes table bookings, so the restaurant never misses an enquiry after hours. Part of my website + AI chatbot package for small businesses.', 'AI chatbot, Restaurant, Bookings', 'Demo', '', '', '#7a2e1d', false, true, 4)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('praisetech-museum', 'Praisetech Museum', 'Websites', 'Museum website build from my GitHub portfolio.', 'A museum-style website from my GitHub portfolio — galleries, exhibits and visitor information presented like a real cultural institution site. See the code and my other builds on GitHub.', 'Website, Gallery, GitHub', 'Live', 'https://github.com/praisehim30', '', '#4a3b63', false, true, 5)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('edumesh-ai', 'EduMesh AI', 'Websites', 'Education + AI web project from my GitHub portfolio.', 'An education-focused AI web project from my GitHub portfolio, exploring how AI tools can support learning. See the code and my other builds on GitHub.', 'AI, Education, GitHub', 'Live', 'https://github.com/praisehim30', '', '#0f5e68', false, true, 6)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('website-intake', 'Website Intake System', 'Websites', 'Client intake website that collects project briefs before a build starts.', 'A client intake website that collects everything needed before a website build — business details, pages, content and photos — in one guided form, so projects start with the right information instead of scattered chat messages.', 'Forms, Client onboarding, GitHub', 'Live', 'https://github.com/praisehim30', '', '#5c4a1f', false, true, 7)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('student-mental-health', 'Student Social Media & Mental Health Analysis', 'Data Analysis', 'Analysis of 4,998 students across 111 countries: social media use and mental-health indicators.', 'A full data analysis project covering 4,998 students in 111 countries — data cleaning, exploratory analysis, methodology, findings and discussion, with clear insights on how social media habits relate to mental-health indicators. The same report structure I deliver for client and academic data work.', 'Data cleaning, Report writing, Insights', 'Demo', '', '', '#14532d', true, true, 8)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('maharashtra-vehicles', 'Maharashtra Vehicle Population Analysis', 'Data Analysis', 'Power BI dashboard and Excel analysis of vehicle population trends.', 'A Power BI dashboard with supporting Excel analysis and a written report on vehicle population patterns in Maharashtra — interactive visuals, trend breakdowns and data insights a decision-maker can act on.', 'Power BI, Excel, Dashboard', 'Demo', '', '', '#7c4a12', false, true, 9)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;
insert into public.projects (id, title, category, summary, description, tags, status, link_url, image_url, accent, featured, published, sort_order) values ('brand-design', 'Brand & Promo Design', 'Graphic Design', 'Brand design, flyers and promo visuals — see 36 videos on TikTok @praisetechhub.', 'Brand identity, promotional flyers, social media designs and short promo videos for businesses. My TikTok, @praisetechhub (Praisetech Creative Hub), carries the design and video work — open it to see the style before you order.', 'Brand identity, Flyers, Promo video', 'Live', 'https://www.tiktok.com/@praisetechhub', '', '#8a2d4b', false, true, 10)
on conflict (id) do update set title = excluded.title, category = excluded.category, summary = excluded.summary, description = excluded.description, tags = excluded.tags, status = excluded.status, link_url = excluded.link_url, image_url = excluded.image_url, accent = excluded.accent, featured = excluded.featured, published = excluded.published, sort_order = excluded.sort_order;

insert into public.packages (id, name, service, price_from, period, blurb, features, highlighted, sort_order) values ('starter-website', 'Starter Website', 'Website Design', 150000, 'one-time', 'A professional online presence for a small business getting started.', 'Up to 5 pages (Home, About, Services, Gallery, Contact)
Mobile-friendly design
WhatsApp chat button
Contact / enquiry form
Basic Google setup (title, description, map)
1 revision round', false, 1)
on conflict (id) do update set name = excluded.name, service = excluded.service, price_from = excluded.price_from, period = excluded.period, blurb = excluded.blurb, features = excluded.features, highlighted = excluded.highlighted, sort_order = excluded.sort_order;
insert into public.packages (id, name, service, price_from, period, blurb, features, highlighted, sort_order) values ('business-website', 'Business Website', 'Website Design', 250000, 'one-time', 'The full package most businesses need — like the coffee and solar demos.', 'Everything in Starter
Online ordering or booking system
Owner backend — update content, prices and photos yourself
Reviews with approval
Blog section
Link-preview image for WhatsApp/Facebook sharing
2 revision rounds', true, 2)
on conflict (id) do update set name = excluded.name, service = excluded.service, price_from = excluded.price_from, period = excluded.period, blurb = excluded.blurb, features = excluded.features, highlighted = excluded.highlighted, sort_order = excluded.sort_order;
insert into public.packages (id, name, service, price_from, period, blurb, features, highlighted, sort_order) values ('ecommerce-custom', 'E-commerce / Custom', 'Website Design', 450000, 'one-time', 'A complete online store or custom platform built around your business.', 'Everything in Business
Product catalogue with cart and checkout
Customer orders dashboard
Custom features (calculator, coverage checker, AI chatbot…)
Staff/owner accounts
Priority support during launch', false, 3)
on conflict (id) do update set name = excluded.name, service = excluded.service, price_from = excluded.price_from, period = excluded.period, blurb = excluded.blurb, features = excluded.features, highlighted = excluded.highlighted, sort_order = excluded.sort_order;
insert into public.packages (id, name, service, price_from, period, blurb, features, highlighted, sort_order) values ('data-analysis', 'Data Analysis', 'Data Analysis', 80000, 'per project', 'Cleaning, analysis, dashboards and a clear written report.', 'Data cleaning and preparation
Analysis with methodology, findings and discussion
Power BI / Excel dashboard
Insights and recommendations', false, 4)
on conflict (id) do update set name = excluded.name, service = excluded.service, price_from = excluded.price_from, period = excluded.period, blurb = excluded.blurb, features = excluded.features, highlighted = excluded.highlighted, sort_order = excluded.sort_order;
insert into public.packages (id, name, service, price_from, period, blurb, features, highlighted, sort_order) values ('brand-design-pkg', 'Brand & Graphic Design', 'Graphic Design', 50000, 'per project', 'Logo, brand identity, flyers and social media designs.', 'Logo and brand identity
Flyers and promo designs
Social media design pack
Source files included', false, 5)
on conflict (id) do update set name = excluded.name, service = excluded.service, price_from = excluded.price_from, period = excluded.period, blurb = excluded.blurb, features = excluded.features, highlighted = excluded.highlighted, sort_order = excluded.sort_order;

insert into public.services (id, title, summary, items, icon, sort_order) values ('website-design', 'Website Design & Development', 'Complete websites for businesses — designed to look professional and turn visitors into customers. This is my main focus.', 'Business & CMS websites you can update yourself
E-commerce stores with ordering
Blogs and landing pages
Website + AI chatbot packages
Owner backend with secure login', 'WEB', 1)
on conflict (id) do update set title = excluded.title, summary = excluded.summary, items = excluded.items, icon = excluded.icon, sort_order = excluded.sort_order;
insert into public.services (id, title, summary, items, icon, sort_order) values ('data-analysis-svc', 'Data Analysis', 'Turn raw data into decisions — clean analysis, dashboards and reports people actually understand.', 'Data cleaning and preparation
Reports: methodology, findings, discussion
Power BI dashboards
Excel analysis and insights', 'DATA', 2)
on conflict (id) do update set title = excluded.title, summary = excluded.summary, items = excluded.items, icon = excluded.icon, sort_order = excluded.sort_order;
insert into public.services (id, title, summary, items, icon, sort_order) values ('graphic-design-svc', 'Graphic & Brand Design', 'Brand design and promo visuals that make a small business look established.', 'Logo and brand identity
Flyers and promo designs
Social media designs
Short promo videos', 'ART', 3)
on conflict (id) do update set title = excluded.title, summary = excluded.summary, items = excluded.items, icon = excluded.icon, sort_order = excluded.sort_order;

insert into public.tools (id, name, level, sort_order) values ('laravel', 'Laravel', 85, 1)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;
insert into public.tools (id, name, level, sort_order) values ('react', 'React + TypeScript', 85, 2)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;
insert into public.tools (id, name, level, sort_order) values ('wordpress', 'WordPress / CMS', 80, 3)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;
insert into public.tools (id, name, level, sort_order) values ('powerbi', 'Power BI', 80, 4)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;
insert into public.tools (id, name, level, sort_order) values ('excel', 'Excel', 85, 5)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;
insert into public.tools (id, name, level, sort_order) values ('figma', 'Figma', 75, 6)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;
insert into public.tools (id, name, level, sort_order) values ('canva', 'Canva / Photoshop', 85, 7)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;
insert into public.tools (id, name, level, sort_order) values ('supabase', 'Supabase / MySQL', 75, 8)
on conflict (id) do update set name = excluded.name, level = excluded.level, sort_order = excluded.sort_order;

insert into public.posts (id, slug, title, excerpt, body, category, cover_url, accent, status, published_at) values ('why-nigerian-business-website', 'why-every-nigerian-business-needs-a-website', 'Why Every Nigerian Business Needs a Website in 2027', 'Customers now check you online before they call. Here is what a proper website does that a WhatsApp status alone cannot.', 'Before a customer calls you, they search for you. If all they find is a WhatsApp number and a few status posts, you look smaller than you are — and the competitor with a proper website wins the job.

## What a website does for you
A website works while you sleep. It shows your products or services with prices, answers the questions customers always ask, and lets people order or book without waiting for you to reply. When you share the link on WhatsApp or Facebook, it carries your picture and headline with it, so every share looks like an advert.

## You stay in control
The websites I build come with an owner backend: you sign in with your own username and password and update prices, photos, products and blog posts yourself. No paying a developer for every small change.

## Start where you are
You do not need the biggest package to start. A clean five-page business website already puts you ahead of most competitors in your area — and it can grow into ordering, booking and a full store as the business grows.', 'Business', '', '#123d2c', 'published', '2027-01-01')
on conflict (id) do update set slug = excluded.slug, title = excluded.title, excerpt = excluded.excerpt, body = excluded.body, category = excluded.category, cover_url = excluded.cover_url, accent = excluded.accent, status = excluded.status, published_at = excluded.published_at;
insert into public.posts (id, slug, title, excerpt, body, category, cover_url, accent, status, published_at) values ('solar-company-website', 'what-a-solar-company-website-should-have', 'What a Solar Company Website Should Have', 'Kits with honest pricing, a coverage checker, a load calculator — the features that turn solar enquiries into orders.', 'Solar is a trust purchase. The customer is spending serious money on something they cannot test in the shop, so the website has to answer their fears before they ever call.

## Show what it can power
A panel wattage means nothing to most buyers. "Powers your fridge, TV, fans and lights" means everything. Every kit on the site should list the appliances it runs, the upfront price, and the pay-small-small option side by side.

## Prove you can reach them
Distribution is the second fear: "Will they deliver to my state? Who installs it?" A coverage checker — pick your state, see your region, delivery time and nearest hub — answers that in five seconds.

## Help them size it right
A load calculator where customers tick their appliances and get a recommended system size turns confusion into a quote request. I built all of this into my Praisetech Solar demo — ask me for a walkthrough, or order your own version.', 'Websites', '', '#7c4a12', 'published', '2027-01-01')
on conflict (id) do update set slug = excluded.slug, title = excluded.title, excerpt = excluded.excerpt, body = excluded.body, category = excluded.category, cover_url = excluded.cover_url, accent = excluded.accent, status = excluded.status, published_at = excluded.published_at;
insert into public.posts (id, slug, title, excerpt, body, category, cover_url, accent, status, published_at) values ('built-3d-coffee-website', 'how-i-built-a-3d-coffee-shop-website', 'How I Built a 3D Coffee Shop Website', 'An animated 3D hero, online ordering, table booking and an owner dashboard — the story behind the Praisetech Coffee demo.', 'Praisetech Coffee started from a single reference image: a cream café homepage with two takeaway cups and the headline "Enjoy Your Morning Coffee". The brief was simple — make it a real, professional, five-page website a café could actually run.

## The 3D hero
The homepage hero is an interactive 3D scene: branded takeaway cups rotating with floating coffee beans and steam, reacting to the mouse. It is the first thing a visitor sees, and it is what makes people stop scrolling.

## Real business features
Under the design sits a working system: a searchable menu with prices, cart and pickup checkout with order references, table reservations, customer reviews that wait for owner approval, and a backend where the owner manages orders, menu items and prices behind a secure login.

## Try it yourself
The demo is live — open it, add a latte to the cart and place a test order. If you run a café or restaurant and want your name on a site like this, that is exactly the package I sell.', 'Behind the build', '/coffee-demo.jpg', '#3b2314', 'published', '2027-01-01')
on conflict (id) do update set slug = excluded.slug, title = excluded.title, excerpt = excluded.excerpt, body = excluded.body, category = excluded.category, cover_url = excluded.cover_url, accent = excluded.accent, status = excluded.status, published_at = excluded.published_at;

