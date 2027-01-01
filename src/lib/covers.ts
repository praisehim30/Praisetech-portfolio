// Designed cover artwork for the seeded projects and articles.
// Live content comes from Supabase, where most image_url / cover_url fields
// are empty, so the frontend falls back to these covers by id / slug.
// An image uploaded later in the backend always takes precedence, except
// the old /coffee-demo.jpg default, which was badly cropped in cards.
export const projectCovers: Record<string, string> = {
  'praisetech-coffee': '/covers/praisetech-coffee.svg',
  'praisetech-solar': '/covers/praisetech-solar.svg',
  'property-platform': '/covers/property-platform.svg',
  'ember-palm': '/covers/ember-palm.svg',
  'praisetech-museum': '/covers/praisetech-museum.svg',
  'edumesh-ai': '/covers/edumesh-ai.svg',
  'website-intake': '/covers/website-intake.svg',
  'student-mental-health': '/covers/student-mental-health.svg',
  'maharashtra-vehicles': '/covers/maharashtra-vehicles.svg',
  'brand-design': '/covers/brand-design.svg',
};

export const postCovers: Record<string, string> = {
  'why-every-nigerian-business-needs-a-website': '/covers/blog-nigerian-business.svg',
  'what-a-solar-company-website-should-have': '/covers/blog-solar-website.svg',
  'how-i-built-a-3d-coffee-shop-website': '/covers/blog-3d-coffee.svg',
};

const OLD_DEFAULT = '/coffee-demo.jpg';

export function projectCover(p: { id: string; image_url?: string }): string {
  if (p.image_url && p.image_url !== OLD_DEFAULT) return p.image_url;
  return projectCovers[p.id] || p.image_url || '';
}

export function postCover(post: { slug: string; cover_url?: string }): string {
  if (post.cover_url && post.cover_url !== OLD_DEFAULT) return post.cover_url;
  return postCovers[post.slug] || post.cover_url || '';
}
