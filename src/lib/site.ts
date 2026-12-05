export const SITE = {
  name: 'CyberHub',
  url: 'https://cyberhub.havocsec.dev',
  description: 'Curated cybersecurity resources, tools, labs, CTFs and learning platforms.',
  github: 'https://github.com/Daniel-wambua/cyberhub',
  gitlab: 'https://gitlab.com/richie-havoc/cyberhub',
};
export const resourceHref = (slug: string) => `/resource/${slug}`;

export const categorySlug = (category: string) =>
  category.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const categoryHref = (category: string) => `/category/${categorySlug(category)}`;

export const formatDate = (value?: string) => {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime()) ? 'unknown' : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};
