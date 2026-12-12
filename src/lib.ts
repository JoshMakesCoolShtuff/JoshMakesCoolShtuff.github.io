import cfg from '../site.config.mjs';
import site from './data/site.json';

export { site };
export const goatcounter: string = cfg.goatcounter || '';
export const categoryOrder: string[] = cfg.categoryOrder || ['hardware', 'software'];
export const base = (cfg.base || '').replace(/\/$/, '');

/** Prefix internal paths (e.g. "/uploads/a.jpg" or "/projects/") with the site base. External URLs pass through. */
export function url(p: string): string {
  if (!p) return p;
  if (/^(https?:|mailto:|data:|#)/.test(p)) return p;
  const path = p.startsWith('/') ? p : '/' + p;
  if (base && (path === base || path.startsWith(base + '/'))) return path;
  return base + path;
}

export function videoEmbed(link?: string): string | null {
  if (!link) return null;
  const yt = link.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  const vm = link.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return null;
}

export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });

/** "Jan 2025 – Aug 2025", "Jan 2025 – Present", or just "Jan 2025" with no end. */
export const fmtRange = (start: Date, end?: Date, current = false) =>
  current ? `${fmtDate(start)} – Present` : end ? `${fmtDate(start)} – ${fmtDate(end)}` : fmtDate(start);

/** Sort key for experience: current roles first, then by end (or start) date, newest first. */
export const experienceOrder = (a: { data: { start: Date; end?: Date; current: boolean } }, b: typeof a) => {
  const k = (e: typeof a) => (e.data.current ? Infinity : (e.data.end ?? e.data.start).getTime());
  return k(b) - k(a) || b.data.start.getTime() - a.data.start.getTime();
};
