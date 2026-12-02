import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_DATA } from '../data/defaultData';
import {
  ExperienceItem,
  MarqueeItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillGroup,
  SkillItem,
} from '../types/portfolio';
import { moveArrayItem, sha256Hex } from '../utils/crypto';

const STORAGE_DATA_KEY = 'portfolio_cms_data_v2';
const STORAGE_DRAFT_KEY = 'portfolio_cms_has_draft_v2';
const SESSION_ADMIN_KEY = 'portfolio_admin_session_v1';

export interface GitHubPublishConfig {
  owner: string;
  repo: string;
  branch: string;
  token: string;
  path?: string;
}

interface PortfolioContextValue {
  data: PortfolioData;
  isAdmin: boolean;
  hasLocalDraft: boolean;
  verifyPasscode: (passcode: string) => Promise<boolean>;
  logoutAdmin: () => void;
  changePasscode: (newPasscode: string) => Promise<void>;
  updateProfile: (updater: (prev: ProfileData) => ProfileData) => void;
  // Projects CRUD + Reorder
  addProject: (project: ProjectItem) => void;
  updateProject: (id: string, project: ProjectItem) => void;
  deleteProject: (id: string) => void;
  reorderProject: (index: number, direction: 'up' | 'down' | 'top') => void;
  // Experiences CRUD + Reorder
  addExperience: (item: ExperienceItem) => void;
  updateExperience: (id: string, item: ExperienceItem) => void;
  deleteExperience: (id: string) => void;
  reorderExperience: (id: string, direction: 'up' | 'down') => void;
  // Skills CRUD + Reorder
  addSkillGroup: (group: SkillGroup) => void;
  deleteSkillGroup: (id: string) => void;
  reorderSkillGroup: (index: number, direction: 'up' | 'down') => void;
  addSkillItem: (groupId: string, item: SkillItem) => void;
  updateSkillItem: (groupId: string, itemId: string, item: SkillItem) => void;
  deleteSkillItem: (groupId: string, itemId: string) => void;
  reorderSkillItem: (groupId: string, itemIndex: number, direction: 'up' | 'down') => void;
  // Marquee CRUD + Reorder
  addMarqueeItem: (item: MarqueeItem) => void;
  updateMarqueeItem: (id: string, item: MarqueeItem) => void;
  deleteMarqueeItem: (id: string) => void;
  reorderMarqueeItem: (index: number, direction: 'up' | 'down') => void;
  // Sync / Export / Import
  exportJson: () => string;
  importJson: (jsonText: string) => void;
  resetToDefault: () => void;
  syncFromLiveJson: () => Promise<boolean>;
  publishToGitHub: (cfg: GitHubPublishConfig) => Promise<string>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function normalizeData(raw: PortfolioData): PortfolioData {
  return {
    ...DEFAULT_DATA,
    ...raw,
    marquee: Array.isArray(raw.marquee) ? raw.marquee : DEFAULT_DATA.marquee,
  };
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasLocalDraft, setHasLocalDraft] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_DRAFT_KEY) === 'true';
  });

  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PortfolioData;
        if (parsed && parsed.profile && Array.isArray(parsed.projects)) {
          return normalizeData(parsed);
        }
      }
    } catch {
      // ignore corrupted local storage
    }
    return DEFAULT_DATA;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return sessionStorage.getItem(SESSION_ADMIN_KEY) === 'true';
  });

  useEffect(() => {
    if (localStorage.getItem(STORAGE_DRAFT_KEY) === 'true') return;
    fetch('/portfolio-data.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((remote: PortfolioData | null) => {
        if (remote && remote.profile && Array.isArray(remote.projects)) {
          const normalized = normalizeData(remote);
          setData(normalized);
          localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(normalized));
        }
      })
      .catch(() => {
        // fallback silently
      });
  }, []);

  const commitDraft = (updater: (prev: PortfolioData) => PortfolioData) => {
    setData((prev) => {
      const next = updater(prev);
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(next));
      localStorage.setItem(STORAGE_DRAFT_KEY, 'true');
      setHasLocalDraft(true);
      return next;
    });
  };

  const verifyPasscode = async (passcode: string): Promise<boolean> => {
    const hash = await sha256Hex(passcode.trim());
    const valid = hash === data.adminPassHash;
    if (valid) {
      setIsAdmin(true);
      sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
    }
    return valid;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    sessionStorage.removeItem(SESSION_ADMIN_KEY);
  };

  const changePasscode = async (newPasscode: string) => {
    const nextHash = await sha256Hex(newPasscode.trim());
    commitDraft((prev) => ({ ...prev, adminPassHash: nextHash }));
  };

  const updateProfile = (updater: (prev: ProfileData) => ProfileData) => {
    commitDraft((prev) => ({ ...prev, profile: updater(prev.profile) }));
  };

  // Projects CRUD + Reorder
  const addProject = (project: ProjectItem) => {
    commitDraft((prev) => ({ ...prev, projects: [project, ...prev.projects] }));
  };

  const updateProject = (id: string, updated: ProjectItem) => {
    commitDraft((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? updated : p)),
    }));
  };

  const deleteProject = (id: string) => {
    commitDraft((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const reorderProject = (index: number, direction: 'up' | 'down' | 'top') => {
    commitDraft((prev) => {
      const target =
        direction === 'top' ? 0 : direction === 'up' ? index - 1 : index + 1;
      return { ...prev, projects: moveArrayItem(prev.projects, index, target) };
    });
  };

  // Experiences CRUD + Reorder
  const addExperience = (item: ExperienceItem) => {
    commitDraft((prev) => ({ ...prev, experiences: [item, ...prev.experiences] }));
  };

  const updateExperience = (id: string, updated: ExperienceItem) => {
    commitDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) => (e.id === id ? updated : e)),
    }));
  };

  const deleteExperience = (id: string) => {
    commitDraft((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  };

  const reorderExperience = (id: string, direction: 'up' | 'down') => {
    commitDraft((prev) => {
      const targetItem = prev.experiences.find((e) => e.id === id);
      if (!targetItem) return prev;
      const sameTypeIndices = prev.experiences
        .map((e, idx) => (e.type === targetItem.type ? idx : -1))
        .filter((idx) => idx !== -1);
      const currentGlobalIdx = prev.experiences.findIndex((e) => e.id === id);
      const posInType = sameTypeIndices.indexOf(currentGlobalIdx);
      const neighborPos = direction === 'up' ? posInType - 1 : posInType + 1;
      if (neighborPos < 0 || neighborPos >= sameTypeIndices.length) return prev;
      const swapGlobalIdx = sameTypeIndices[neighborPos];
      const next = [...prev.experiences];
      const temp = next[currentGlobalIdx];
      next[currentGlobalIdx] = next[swapGlobalIdx];
      next[swapGlobalIdx] = temp;
      return { ...prev, experiences: next };
    });
  };

  // Skills CRUD + Reorder
  const addSkillGroup = (group: SkillGroup) => {
    commitDraft((prev) => ({ ...prev, skills: [...prev.skills, group] }));
  };

  const deleteSkillGroup = (id: string) => {
    commitDraft((prev) => ({
      ...prev,
      skills: prev.skills.filter((g) => g.id !== id),
    }));
  };

  const reorderSkillGroup = (index: number, direction: 'up' | 'down') => {
    commitDraft((prev) => ({
      ...prev,
      skills: moveArrayItem(prev.skills, index, direction === 'up' ? index - 1 : index + 1),
    }));
  };

  const addSkillItem = (groupId: string, item: SkillItem) => {
    commitDraft((prev) => ({
      ...prev,
      skills: prev.skills.map((g) =>
        g.id === groupId ? { ...g, items: [...g.items, item] } : g
      ),
    }));
  };

  const updateSkillItem = (groupId: string, itemId: string, updated: SkillItem) => {
    commitDraft((prev) => ({
      ...prev,
      skills: prev.skills.map((g) =>
        g.id === groupId
          ? { ...g, items: g.items.map((it) => (it.id === itemId ? updated : it)) }
          : g
      ),
    }));
  };

  const deleteSkillItem = (groupId: string, itemId: string) => {
    commitDraft((prev) => ({
      ...prev,
      skills: prev.skills.map((g) =>
        g.id === groupId ? { ...g, items: g.items.filter((it) => it.id !== itemId) } : g
      ),
    }));
  };

  const reorderSkillItem = (groupId: string, itemIndex: number, direction: 'up' | 'down') => {
    commitDraft((prev) => ({
      ...prev,
      skills: prev.skills.map((g) =>
        g.id === groupId
          ? {
              ...g,
              items: moveArrayItem(
                g.items,
                itemIndex,
                direction === 'up' ? itemIndex - 1 : itemIndex + 1
              ),
            }
          : g
      ),
    }));
  };

  // Marquee CRUD + Reorder
  const addMarqueeItem = (item: MarqueeItem) => {
    commitDraft((prev) => ({ ...prev, marquee: [item, ...prev.marquee] }));
  };

  const updateMarqueeItem = (id: string, updated: MarqueeItem) => {
    commitDraft((prev) => ({
      ...prev,
      marquee: prev.marquee.map((m) => (m.id === id ? updated : m)),
    }));
  };

  const deleteMarqueeItem = (id: string) => {
    commitDraft((prev) => ({
      ...prev,
      marquee: prev.marquee.filter((m) => m.id !== id),
    }));
  };

  const reorderMarqueeItem = (index: number, direction: 'up' | 'down') => {
    commitDraft((prev) => ({
      ...prev,
      marquee: moveArrayItem(prev.marquee, index, direction === 'up' ? index - 1 : index + 1),
    }));
  };

  const exportJson = () => {
    const payload: PortfolioData = {
      ...data,
      publishedAt: new Date().toISOString(),
    };
    return JSON.stringify(payload, null, 2);
  };

  const importJson = (jsonText: string) => {
    const parsed = JSON.parse(jsonText) as PortfolioData;
    if (!parsed || !parsed.profile || !Array.isArray(parsed.projects)) {
      throw new Error('Invalid portfolio JSON format');
    }
    commitDraft(() => normalizeData(parsed));
  };

  const resetToDefault = () => {
    localStorage.removeItem(STORAGE_DATA_KEY);
    localStorage.removeItem(STORAGE_DRAFT_KEY);
    setHasLocalDraft(false);
    setData(DEFAULT_DATA);
  };

  const syncFromLiveJson = async (): Promise<boolean> => {
    const res = await fetch('/portfolio-data.json', { cache: 'no-store' });
    if (!res.ok) return false;
    const remote = (await res.json()) as PortfolioData;
    if (!remote || !remote.profile) return false;
    const normalized = normalizeData(remote);
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(normalized));
    localStorage.removeItem(STORAGE_DRAFT_KEY);
    setHasLocalDraft(false);
    setData(normalized);
    return true;
  };

  const publishToGitHub = async (cfg: GitHubPublishConfig): Promise<string> => {
    const filePath = cfg.path || 'public/portfolio-data.json';
    const apiBase = `https://api.github.com/repos/${cfg.owner.trim()}/${cfg.repo.trim()}/contents/${filePath}`;
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${cfg.token.trim()}`,
      'Content-Type': 'application/json',
    };

    let existingSha: string | undefined;
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(cfg.branch.trim())}`, {
      headers,
    });
    if (getRes.ok) {
      const meta = (await getRes.json()) as { sha?: string };
      existingSha = meta.sha;
    } else if (getRes.status !== 404) {
      const errText = await getRes.text();
      throw new Error(`GitHub GET error (${getRes.status}): ${errText}`);
    }

    const updatedPayload: PortfolioData = {
      ...data,
      publishedAt: new Date().toISOString(),
    };
    const jsonString = JSON.stringify(updatedPayload, null, 2);

    const putRes = await fetch(apiBase, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: `chore(portfolio): update portfolio content (${new Date().toISOString().slice(0, 10)})`,
        content: utf8ToBase64(jsonString),
        branch: cfg.branch.trim(),
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      throw new Error(`GitHub PUT error (${putRes.status}): ${errText}`);
    }

    const putData = (await putRes.json()) as { commit?: { html_url?: string } };
    setData(updatedPayload);
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(updatedPayload));
    localStorage.removeItem(STORAGE_DRAFT_KEY);
    setHasLocalDraft(false);
    return putData.commit?.html_url || 'Committed successfully';
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isAdmin,
        hasLocalDraft,
        verifyPasscode,
        logoutAdmin,
        changePasscode,
        updateProfile,
        addProject,
        updateProject,
        deleteProject,
        reorderProject,
        addExperience,
        updateExperience,
        deleteExperience,
        reorderExperience,
        addSkillGroup,
        deleteSkillGroup,
        reorderSkillGroup,
        addSkillItem,
        updateSkillItem,
        deleteSkillItem,
        reorderSkillItem,
        addMarqueeItem,
        updateMarqueeItem,
        deleteMarqueeItem,
        reorderMarqueeItem,
        exportJson,
        importJson,
        resetToDefault,
        syncFromLiveJson,
        publishToGitHub,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
