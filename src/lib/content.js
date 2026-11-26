import { defaultAbout, defaultBuildingItems, defaultJourneyMilestones, defaultJournalPosts, defaultProjects } from '../data/defaultContent';
import { siteConfig } from '../data/siteConfig';

const STORAGE_KEY = 'mesoverse-content-v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

export function getDefaultContent() {
  return {
    site: clone(siteConfig),
    about: clone(defaultAbout),
    projects: clone(defaultProjects),
    journalPosts: clone(defaultJournalPosts),
    buildingItems: clone(defaultBuildingItems),
    journeyMilestones: clone(defaultJourneyMilestones),
  };
}

export function loadLocalContent() {
  const defaults = getDefaultContent();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      site: { ...defaults.site, ...parsed.site, brand: { ...defaults.site.brand, ...parsed.site?.brand }, socialLinks: { ...defaults.site.socialLinks, ...parsed.site?.socialLinks }, contact: { ...defaults.site.contact, ...parsed.site?.contact }, images: { ...defaults.site.images, ...parsed.site?.images } },
      about: { ...defaults.about, ...parsed.about },
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      journalPosts: Array.isArray(parsed.journalPosts) ? parsed.journalPosts : defaults.journalPosts,
      buildingItems: Array.isArray(parsed.buildingItems) ? parsed.buildingItems : defaults.buildingItems,
      journeyMilestones: Array.isArray(parsed.journeyMilestones) ? parsed.journeyMilestones : defaults.journeyMilestones,
    };
  } catch {
    return defaults;
  }
}

export function saveLocalContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function formatDate(value) {
  if (!value) return 'Date to be added';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
