/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabaseConfigured } from '../lib/supabase';
import { getDefaultContent, loadLocalContent, saveLocalContent } from '../lib/content';
import {
  deleteBuildingItem, deleteJourneyMilestone, deleteJournalPost, deleteProject,
  fetchAdminContent, fetchPublicContent, getMediaUrl, saveSiteSettings,
  uploadMedia, upsertBuildingItem, upsertJourneyMilestone, upsertJournalPost, upsertProject,
} from '../lib/cms';

const ContentContext = createContext(null);

function resolvePath(value) {
  return value ? getMediaUrl(value) : value;
}

function resolveContent(data) {
  return {
    ...data,
    site: {
      ...data.site,
      images: {
        ...data.site.images,
        heroPortrait: resolvePath(data.site.images?.heroPortrait),
        aboutPortrait: resolvePath(data.site.images?.aboutPortrait),
      },
    },
    about: { ...data.about, portrait: resolvePath(data.about?.portrait) },
    projects: (data.projects || []).map((p) => ({ ...p, imagePath: resolvePath(p.imagePath), galleryPaths: (p.galleryPaths || []).map(resolvePath) })),
    journalPosts: (data.journalPosts || []).map((p) => ({ ...p, imagePath: resolvePath(p.imagePath) })),
    buildingItems: (data.buildingItems || []).map((p) => ({ ...p, imagePath: resolvePath(p.imagePath) })),
  };
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => (supabaseConfigured ? getDefaultContent() : loadLocalContent()));
  const [isReady, setIsReady] = useState(!supabaseConfigured);
  const [source, setSource] = useState(supabaseConfigured ? 'loading' : 'local');

  const refreshPublic = useCallback(async () => {
    if (!supabaseConfigured) {
      const local = loadLocalContent();
      setContent(local);
      setSource('local');
      setIsReady(true);
      return local;
    }
    const data = await fetchPublicContent();
    const resolved = resolveContent(data);
    setContent(resolved);
    setSource(data.source || 'supabase');
    setIsReady(true);
    return resolved;
  }, []);

  const refreshAdmin = useCallback(async () => {
    if (!supabaseConfigured) {
      const local = loadLocalContent();
      setContent(local);
      setSource('local');
      setIsReady(true);
      return local;
    }
    const data = await fetchAdminContent();
    const resolved = resolveContent(data);
    setContent(resolved);
    setSource('supabase');
    setIsReady(true);
    return resolved;
  }, []);

  useEffect(() => {
    refreshPublic().catch((err) => {
      console.warn('Content load failed', err);
      setContent(getDefaultContent());
      setSource('defaults');
      setIsReady(true);
    });
  }, [refreshPublic]);

  useEffect(() => {
    if (!supabaseConfigured) saveLocalContent(content);
  }, [content]);

  const updateContent = useCallback((updater) => {
    setContent((prev) => (typeof updater === 'function' ? updater(prev) : updater));
  }, []);

  const api = useMemo(() => ({
    content,
    isReady,
    source,
    supabaseConfigured,
    refreshPublic,
    refreshAdmin,
    updateContent,
    resetContent: () => setContent(getDefaultContent()),
    saveSiteSettings: async (site, about) => { await saveSiteSettings(site, about); return refreshAdmin(); },
    upsertProject: async (project) => { await upsertProject(project); return refreshAdmin(); },
    deleteProject: async (id) => { await deleteProject(id); return refreshAdmin(); },
    upsertJournalPost: async (post) => { await upsertJournalPost(post); return refreshAdmin(); },
    deleteJournalPost: async (id) => { await deleteJournalPost(id); return refreshAdmin(); },
    upsertBuildingItem: async (item) => { await upsertBuildingItem(item); return refreshAdmin(); },
    deleteBuildingItem: async (id) => { await deleteBuildingItem(id); return refreshAdmin(); },
    upsertJourneyMilestone: async (item) => { await upsertJourneyMilestone(item); return refreshAdmin(); },
    deleteJourneyMilestone: async (id) => { await deleteJourneyMilestone(id); return refreshAdmin(); },
    uploadMedia: async (file, folder) => uploadMedia(file, folder),
  }), [content, isReady, source, refreshPublic, refreshAdmin, updateContent]);

  return <ContentContext.Provider value={api}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
}
