// Real homepage screenshots for the seeded projects and articles.
// Live content comes from Supabase, where most image_url / cover_url fields
// are empty, so the frontend falls back to these covers by id / slug.
// An image uploaded later in the backend always takes precedence, except
// the old /coffee-demo.jpg default, which was badly cropped in cards.
export const projectCovers: Record<string, string> = {
  'praisetech-coffee': '/covers/praisetech-coffee.jpg',
  'praisetech-solar': '/covers/praisetech-solar.jpg',
  'property-platform': '/covers/property-platform.jpg',
  'ember-palm': '/covers/ember-palm.jpg',
  'praisetech-museum': '/covers/praisetech-museum.jpg',
  'edumesh-ai': '/covers/edumesh-ai.jpg',
  'website-intake': '/covers/website-intake.jpg',
  'student-mental-health': '/covers/student-mental-health.jpg',
  'maharashtra-vehicles': '/covers/maharashtra-vehicles.jpg',
  'brand-design': '/covers/brand-design.jpg',
};

export const postCovers: Record<string, string> = {
  'why-every-nigerian-business-needs-a-website': '/covers/blog-nigerian-business.jpg',
  'what-a-solar-company-website-should-have': '/covers/blog-solar-website.jpg',
  'how-i-built-a-3d-coffee-shop-website': '/covers/blog-3d-coffee.jpg',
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
