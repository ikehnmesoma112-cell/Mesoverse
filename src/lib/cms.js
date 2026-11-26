import { supabase, supabaseConfigured } from './supabase';
import { getDefaultContent, slugify } from './content';

const BUCKET = 'media';
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const isUuid = (value) => UUID_RE.test(String(value || ''));

export function getMediaUrl(path) {
  if (!path) return '';
  if (/^(https?:\/\/|data:|\/)/i.test(path)) return path;
  if (!supabaseConfigured || !supabase) return path;
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return data?.publicUrl || path;
}

export async function uploadMedia(file, folder = 'uploads') {
  if (!supabaseConfigured || !supabase) throw new Error('Supabase is not configured.');
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase();
  const safeBase = slugify(file.name.replace(/\.[^.]+$/, '')).slice(0, 50) || 'file';
  const path = `${folder}/${Date.now()}-${safeBase}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
    contentType: file.type || undefined,
  });
  if (error) throw error;
  return path;
}

function mapProject(row) {
  return {
    id: row.id,
    title: row.title || '',
    slug: row.slug || '',
    category: row.category || 'Web Development',
    shortDescription: row.short_description || '',
    fullDescription: row.full_description || '',
    technologies: Array.isArray(row.technologies) ? row.technologies : [],
    status: row.status || 'In progress',
    liveUrl: row.live_url || '',
    githubUrl: row.github_url || '',
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    imagePath: row.image_path || '',
    galleryPaths: Array.isArray(row.gallery_paths) ? row.gallery_paths : [],
    createdAt: row.created_at || '',
  };
}

function projectToDb(p) {
  return {
    title: p.title,
    slug: p.slug || slugify(p.title),
    category: p.category,
    short_description: p.shortDescription || '',
    full_description: p.fullDescription || '',
    technologies: p.technologies || [],
    status: p.status || 'In progress',
    live_url: p.liveUrl || null,
    github_url: p.githubUrl || null,
    featured: Boolean(p.featured),
    published: Boolean(p.published),
    image_path: p.imagePath || null,
    gallery_paths: p.galleryPaths || [],
  };
}

function mapJournal(row) {
  return {
    id: row.id,
    title: row.title || '',
    slug: row.slug || '',
    caption: row.caption || '',
    description: row.description || '',
    category: row.category || 'New Experiments',
    imagePath: row.image_path || '',
    externalUrl: row.external_url || '',
    embedUrl: row.embed_url || '',
    postDate: row.post_date || '',
    published: Boolean(row.published),
  };
}

function journalToDb(p) {
  return {
    title: p.title,
    slug: p.slug || slugify(p.title),
    caption: p.caption || '',
    description: p.description || '',
    category: p.category || 'New Experiments',
    image_path: p.imagePath || null,
    external_url: p.externalUrl || null,
    embed_url: p.embedUrl || null,
    post_date: p.postDate || new Date().toISOString().slice(0, 10),
    published: Boolean(p.published),
  };
}

function mapBuilding(row) {
  return {
    id: row.id,
    title: row.title || '',
    description: row.description || '',
    imagePath: row.image_path || '',
    status: row.status || 'In Progress',
    category: row.category || '',
    projectDate: row.project_date || '',
    published: Boolean(row.published),
  };
}

function buildingToDb(p) {
  return {
    title: p.title,
    description: p.description || '',
    image_path: p.imagePath || null,
    status: p.status || 'In Progress',
    category: p.category || null,
    project_date: p.projectDate || null,
    published: Boolean(p.published),
  };
}

function mapJourney(row) {
  return {
    id: row.id,
    title: row.title || '',
    description: row.description || '',
    milestoneDate: row.milestone_date || '',
    sortOrder: row.sort_order ?? 0,
    published: Boolean(row.published),
  };
}

function journeyToDb(p) {
  return {
    title: p.title,
    description: p.description || '',
    milestone_date: p.milestoneDate || null,
    sort_order: Number(p.sortOrder || 0),
    published: Boolean(p.published),
  };
}

function normalizeSite(defaults, settingsMap) {
  const site = settingsMap.site || {};
  const about = settingsMap.about || {};
  return {
    site: {
      ...defaults.site,
      ...site,
      brand: { ...defaults.site.brand, ...(site.brand || {}) },
      socialLinks: { ...defaults.site.socialLinks, ...(site.socialLinks || {}) },
      contact: { ...defaults.site.contact, ...(site.contact || {}) },
      images: { ...defaults.site.images, ...(site.images || {}) },
    },
    about: { ...defaults.about, ...about },
  };
}

export async function fetchPublicContent() {
  const defaults = getDefaultContent();
  if (!supabaseConfigured || !supabase) return { ...defaults, source: 'defaults' };

  const [settingsRes, projectsRes, journalRes, buildingRes, journeyRes] = await Promise.all([
    supabase.from('site_settings').select('key,value'),
    supabase.from('projects').select('*').eq('published', true).order('created_at', { ascending: false }),
    supabase.from('journal_posts').select('*').eq('published', true).order('post_date', { ascending: false }),
    supabase.from('currently_building').select('*').eq('published', true).order('created_at', { ascending: false }),
    supabase.from('journey_milestones').select('*').eq('published', true).order('sort_order', { ascending: true }),
  ]);

  const errors = [settingsRes.error, projectsRes.error, journalRes.error, buildingRes.error, journeyRes.error].filter(Boolean);
  if (errors.length) {
    console.warn('Supabase public content fetch failed, using defaults.', errors[0]);
    return { ...defaults, source: 'defaults' };
  }

  const settingsMap = Object.fromEntries((settingsRes.data || []).map((r) => [r.key, r.value]));
  const { site, about } = normalizeSite(defaults, settingsMap);
  const projects = (projectsRes.data || []).map(mapProject);
  const journalPosts = (journalRes.data || []).map(mapJournal);
  const buildingItems = (buildingRes.data || []).map(mapBuilding);
  const journeyMilestones = (journeyRes.data || []).map(mapJourney);
  const hasAny = Object.keys(settingsMap).length || projects.length || journalPosts.length || buildingItems.length || journeyMilestones.length;

  return {
    site: hasAny ? site : defaults.site,
    about: hasAny ? about : defaults.about,
    projects: projects.length ? projects : (hasAny ? [] : defaults.projects),
    journalPosts: journalPosts.length ? journalPosts : (hasAny ? [] : defaults.journalPosts),
    buildingItems: buildingItems.length ? buildingItems : (hasAny ? [] : defaults.buildingItems),
    journeyMilestones: journeyMilestones.length ? journeyMilestones : (hasAny ? [] : defaults.journeyMilestones),
    source: 'supabase',
  };
}

export async function fetchAdminContent() {
  const defaults = getDefaultContent();
  if (!supabaseConfigured || !supabase) return { ...defaults, source: 'defaults' };

  const [settingsRes, projectsRes, journalRes, buildingRes, journeyRes] = await Promise.all([
    supabase.from('site_settings').select('key,value'),
    supabase.from('projects').select('*').order('created_at', { ascending: false }),
    supabase.from('journal_posts').select('*').order('post_date', { ascending: false }),
    supabase.from('currently_building').select('*').order('created_at', { ascending: false }),
    supabase.from('journey_milestones').select('*').order('sort_order', { ascending: true }),
  ]);
  const firstError = [settingsRes.error, projectsRes.error, journalRes.error, buildingRes.error, journeyRes.error].find(Boolean);
  if (firstError) throw firstError;

  const settingsMap = Object.fromEntries((settingsRes.data || []).map((r) => [r.key, r.value]));
  const { site, about } = normalizeSite(defaults, settingsMap);
  const projects = (projectsRes.data || []).map(mapProject);
  const journalPosts = (journalRes.data || []).map(mapJournal);
  const buildingItems = (buildingRes.data || []).map(mapBuilding);
  const journeyMilestones = (journeyRes.data || []).map(mapJourney);
  const hasAny = Object.keys(settingsMap).length || projects.length || journalPosts.length || buildingItems.length || journeyMilestones.length;
  return {
    site: hasAny ? site : defaults.site,
    about: hasAny ? about : defaults.about,
    projects: projects.length ? projects : (hasAny ? [] : defaults.projects),
    journalPosts: journalPosts.length ? journalPosts : (hasAny ? [] : defaults.journalPosts),
    buildingItems: buildingItems.length ? buildingItems : (hasAny ? [] : defaults.buildingItems),
    journeyMilestones: journeyMilestones.length ? journeyMilestones : (hasAny ? [] : defaults.journeyMilestones),
    source: 'supabase',
  };
}

export async function saveSiteSettings(site, about) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const payload = [
    { key: 'site', value: site },
    { key: 'about', value: about },
  ];
  const { error } = await supabase.from('site_settings').upsert(payload, { onConflict: 'key' });
  if (error) throw error;
}

export async function upsertProject(project) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const row = projectToDb(project);
  const query = isUuid(project.id)
    ? supabase.from('projects').update(row).eq('id', project.id).select('*').single()
    : supabase.from('projects').insert(row).select('*').single();
  const { data, error } = await query;
  if (error) throw error;
  return mapProject(data);
}

export async function deleteProject(id) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertJournalPost(post) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const row = journalToDb(post);
  const query = isUuid(post.id)
    ? supabase.from('journal_posts').update(row).eq('id', post.id).select('*').single()
    : supabase.from('journal_posts').insert(row).select('*').single();
  const { data, error } = await query;
  if (error) throw error;
  return mapJournal(data);
}

export async function deleteJournalPost(id) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('journal_posts').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertBuildingItem(item) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const row = buildingToDb(item);
  const query = isUuid(item.id)
    ? supabase.from('currently_building').update(row).eq('id', item.id).select('*').single()
    : supabase.from('currently_building').insert(row).select('*').single();
  const { data, error } = await query;
  if (error) throw error;
  return mapBuilding(data);
}

export async function deleteBuildingItem(id) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('currently_building').delete().eq('id', id);
  if (error) throw error;
}

export async function upsertJourneyMilestone(item) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const row = journeyToDb(item);
  const query = isUuid(item.id)
    ? supabase.from('journey_milestones').update(row).eq('id', item.id).select('*').single()
    : supabase.from('journey_milestones').insert(row).select('*').single();
  const { data, error } = await query;
  if (error) throw error;
  return mapJourney(data);
}

export async function deleteJourneyMilestone(id) {
  if (!supabase) throw new Error('Supabase is not configured.');
  const { error } = await supabase.from('journey_milestones').delete().eq('id', id);
  if (error) throw error;
}
