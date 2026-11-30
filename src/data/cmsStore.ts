import { useSyncExternalStore } from 'react';
import {
  getArticlesFor as getBaseArticlesFor,
  type ArticleNavGroup,
  type ResearchArticle,
} from './articles';
import type { DimensionId } from './dimensions';
import {
  getVersionsForCompany as getBaseVersionsForCompany,
  normalizeDimensionVersions,
  type CompanyVersion,
} from './versions';

const CMS_ARTICLES_KEY = 'gptdocs-cms-articles-v1';
const CMS_CUSTOM_PAGES_KEY = 'gptdocs-cms-custom-pages-v1';
const CMS_VERSIONS_KEY = 'gptdocs-cms-versions-v1';

type ArticleOverridesMap = Record<string, ResearchArticle>; // key: `${ticker}:${dimensionId}:${slug}`
type CustomPagesMap = Record<string, ResearchArticle[]>; // key: `${ticker}:${dimensionId}`
type CustomVersionsMap = Record<string, CompanyVersion[]>; // key: `${ticker}`

interface CmsSnapshot {
  overrides: ArticleOverridesMap;
  customPages: CustomPagesMap;
  customVersions: CustomVersionsMap;
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

let snapshot: CmsSnapshot = {
  overrides: loadJson<ArticleOverridesMap>(CMS_ARTICLES_KEY, {}),
  customPages: loadJson<CustomPagesMap>(CMS_CUSTOM_PAGES_KEY, {}),
  customVersions: loadJson<CustomVersionsMap>(CMS_VERSIONS_KEY, {}),
};

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeCms(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getCmsSnapshot(): CmsSnapshot {
  return snapshot;
}

export function useCmsSnapshot(): CmsSnapshot {
  return useSyncExternalStore(subscribeCms, getCmsSnapshot, getCmsSnapshot);
}

export function saveArticleOverride(article: ResearchArticle) {
  const ticker = article.ticker.toUpperCase();
  const scopeKey = `${ticker}:${article.dimensionId}`;
  const fullKey = `${scopeKey}:${article.slug}`;

  const existingCustomList = snapshot.customPages[scopeKey] ?? [];
  const customIdx = existingCustomList.findIndex((a) => a.slug === article.slug);

  let nextCustomPages = snapshot.customPages;
  if (customIdx >= 0) {
    const updatedList = [...existingCustomList];
    updatedList[customIdx] = article;
    nextCustomPages = { ...snapshot.customPages, [scopeKey]: updatedList };
    localStorage.setItem(CMS_CUSTOM_PAGES_KEY, JSON.stringify(nextCustomPages));
  }

  const nextOverrides: ArticleOverridesMap = {
    ...snapshot.overrides,
    [fullKey]: article,
  };
  localStorage.setItem(CMS_ARTICLES_KEY, JSON.stringify(nextOverrides));

  snapshot = {
    ...snapshot,
    overrides: nextOverrides,
    customPages: nextCustomPages,
  };
  emitChange();
}

export function createCustomArticle(article: ResearchArticle) {
  const ticker = article.ticker.toUpperCase();
  const scopeKey = `${ticker}:${article.dimensionId}`;
  const fullKey = `${scopeKey}:${article.slug}`;
  const existing = snapshot.customPages[scopeKey] ?? [];

  const nextCustomPages: CustomPagesMap = {
    ...snapshot.customPages,
    [scopeKey]: [...existing.filter((a) => a.slug !== article.slug), article],
  };
  const nextOverrides: ArticleOverridesMap = {
    ...snapshot.overrides,
    [fullKey]: article,
  };

  localStorage.setItem(CMS_CUSTOM_PAGES_KEY, JSON.stringify(nextCustomPages));
  localStorage.setItem(CMS_ARTICLES_KEY, JSON.stringify(nextOverrides));

  snapshot = {
    ...snapshot,
    overrides: nextOverrides,
    customPages: nextCustomPages,
  };
  emitChange();
}

export function resetArticleOverride(ticker: string, dimensionId: DimensionId, slug: string) {
  const upper = ticker.toUpperCase();
  const fullKey = `${upper}:${dimensionId}:${slug}`;
  const nextOverrides = { ...snapshot.overrides };
  delete nextOverrides[fullKey];
  localStorage.setItem(CMS_ARTICLES_KEY, JSON.stringify(nextOverrides));

  snapshot = {
    ...snapshot,
    overrides: nextOverrides,
  };
  emitChange();
}

export function isArticleCustomized(
  ticker: string,
  dimensionId: DimensionId,
  slug: string,
): boolean {
  const fullKey = `${ticker.toUpperCase()}:${dimensionId}:${slug}`;
  return Boolean(snapshot.overrides[fullKey]);
}

export function getLiveArticlesFor(
  ticker: string,
  dimensionId: DimensionId,
): ResearchArticle[] {
  const upper = ticker.toUpperCase();
  const scopeKey = `${upper}:${dimensionId}`;
  const base = getBaseArticlesFor(upper, dimensionId).map((art) => {
    const override = snapshot.overrides[`${scopeKey}:${art.slug}`];
    return override ?? art;
  });
  const extras = (snapshot.customPages[scopeKey] ?? []).filter(
    (c) => !base.some((b) => b.slug === c.slug),
  );
  return [...base, ...extras];
}

export function getLiveArticleGroupsFor(
  ticker: string,
  dimensionId: DimensionId,
): ArticleNavGroup[] {
  const all = getLiveArticlesFor(ticker, dimensionId);
  const defaultOrder = [
    '研究导读',
    '核心专题深拆',
    '对标与风险验证',
    '产业链与技术底座',
    '全球化与区域市场',
    '一手财报与溯源档案',
  ];
  const extraGroups = Array.from(
    new Set(all.map((a) => a.group).filter((g) => !defaultOrder.includes(g))),
  );
  const order = [...defaultOrder, ...extraGroups];
  return order
    .map((groupTitle) => ({
      groupTitle,
      items: all.filter((a) => a.group === groupTitle),
    }))
    .filter((g) => g.items.length > 0);
}

export function getLiveArticleBySlug(
  ticker: string,
  dimensionId: DimensionId,
  slug?: string,
): ResearchArticle {
  const list = getLiveArticlesFor(ticker, dimensionId);
  if (!slug) return list[0];
  return list.find((a) => a.slug === slug) ?? list[0];
}

export function getLiveVersionsForCompany(ticker?: string): CompanyVersion[] {
  const upper = (ticker ?? 'AAPL').toUpperCase();
  const custom = snapshot.customVersions[upper];
  if (custom && custom.length > 0) {
    return custom;
  }
  return getBaseVersionsForCompany(upper);
}

export function getLiveVersionsForCompanyDimension(
  ticker?: string,
  dimensionId?: DimensionId,
): CompanyVersion[] {
  const all = getLiveVersionsForCompany(ticker);
  if (!dimensionId) return all;
  const scoped = all.filter((v) => v.updatedDimensions.includes(dimensionId));
  return normalizeDimensionVersions(scoped);
}

export function resolveLiveCompanyVersion(
  ticker?: string,
  versionParam?: string | null,
  dimensionId?: DimensionId,
): CompanyVersion | null {
  const list = dimensionId
    ? getLiveVersionsForCompanyDimension(ticker, dimensionId)
    : getLiveVersionsForCompany(ticker);
  if (list.length === 0) return null;
  if (!versionParam) return list[0];
  return list.find((v) => v.version === versionParam) ?? list[0];
}

export function publishNewCompanyVersion(newVer: CompanyVersion) {
  const upper = newVer.ticker.toUpperCase();
  const current = getLiveVersionsForCompany(upper).map((v) => ({
    ...v,
    isLatest: false,
    statusLabel: v.statusLabel === '最新' ? '归档' : v.statusLabel,
  }));

  const filtered = current.filter((v) => v.version !== newVer.version);
  const updated: CompanyVersion[] = [
    { ...newVer, ticker: upper, isLatest: true, statusLabel: '最新' },
    ...filtered,
  ];

  const nextVersions: CustomVersionsMap = {
    ...snapshot.customVersions,
    [upper]: updated,
  };
  localStorage.setItem(CMS_VERSIONS_KEY, JSON.stringify(nextVersions));
  snapshot = {
    ...snapshot,
    customVersions: nextVersions,
  };
  emitChange();
}

export function updateVersionChangelog(ticker: string, versionCode: string, changelog: string) {
  const upper = ticker.toUpperCase();
  const current = getLiveVersionsForCompany(upper).map((v) =>
    v.version === versionCode ? { ...v, changelog } : v,
  );
  const nextVersions: CustomVersionsMap = {
    ...snapshot.customVersions,
    [upper]: current,
  };
  localStorage.setItem(CMS_VERSIONS_KEY, JSON.stringify(nextVersions));
  snapshot = {
    ...snapshot,
    customVersions: nextVersions,
  };
  emitChange();
}
