// Base API configuration for Devopstrio MSP Insights
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://mediahub-backend-docker-hgh6hzgacraqbhb2.southindia-01.azurewebsites.net";
const COMPANY_ID = process.env.NEXT_PUBLIC_COMPANY_ID || "MSP-904128";

const API_PREFIX = "/api";

export interface PostBlock {
  type: string;
  data: {
    value?: string;
    items?: string[];
    alt?: string;
    caption?: string;
    author?: string;
    language?: string;
    label?: string;
    type?: string;
    tone?: string;
    variant?: string;
    embed_url?: string;
    file_id?: string;
    url?: string;
    title?: string;
  };
}

export interface TransformedPost {
  id: string;
  slug: string;
  title: string;
  section: {
    name: string;
    slug: string;
  };
  category: {
    name: string;
    slug: string;
  };
  excerpt: string;
  image: string | null;
  content: string;
  date: string;
  author: string;
  readTime: number;
  tags: string[];
  views: number;
  likes: number;
  comments: number;
  featured: boolean;
  rawBlocks?: PostBlock[];
}

export function slugify(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const SECTION_SLUG_MAP: Record<string, string> = {
  "Insights & Knowledge": "insights-knowledge",
  "News & Events": "news-events",
  "Life at Devopstrio MSP": "life-at",
  "Success Stories": "success-stories"
};

const CATEGORY_SLUG_MAP: Record<string, string> = {
  "Blogs": "blogs",
  "Case Studies": "case-studies",
  "Podcasts": "podcasts",
  "Newsletters": "newsletters",
  "Our Offerings": "our-offerings",
  "White Paper": "white-paper",
  "Awards & Milestones": "awards-milestones",
  "Industry Events": "industry-events",
  "Company Announcements": "company-announcements",
  "Achievements": "achievements",
  "Celebrations": "celebrations",
  "Team Culture": "team-culture",
  "Posters": "posters",
  "Community": "community",
  "Client Transformations": "client-transformations",
  "Impact Metrics": "impact-metrics",
  "Testimonials": "testimonials"
};

function getSectionSlug(name: string): string {
  if (!name) return "";
  return SECTION_SLUG_MAP[name] || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getCategorySlug(name: string): string {
  if (!name) return "";
  return CATEGORY_SLUG_MAP[name] || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const globalServerCache = new Map<string, { data: any; timestamp: number }>();
const globalPendingRequests = new Map<string, Promise<any>>();
const SERVER_CACHE_TTL = 60 * 1000; // 1 minute in-memory cache

export function isPublishedPost(item: any): boolean {
  if (!item) return false;
  const status = (item.status || "published").toLowerCase();
  if (status !== "published") return false;
  if (item.is_deleted === true || status === "deleted" || status === "archived" || status === "draft") {
    return false;
  }
  return true;
}

class InsightsApiService {
  private baseUrl: string;
  private companyId: string;
  private cache: Map<string, { data: any; timestamp: number }>;
  private pendingRequests: Map<string, Promise<any>>;

  constructor() {
    const isClient = typeof window !== "undefined";
    this.baseUrl = isClient ? "/api/insights-proxy" : API_BASE_URL.replace(/\/$/, "");
    this.companyId = COMPANY_ID;
    this.cache = new Map();
    this.pendingRequests = new Map();
  }

  getImageUrl(fileId?: string): string {
    if (!fileId) return "";
    return `${this.baseUrl}${API_PREFIX}/images/${fileId}`;
  }

  getDocumentUrl(fileId?: string, fallbackUrl?: string): string {
    // Always the same-origin proxy path (a next.config rewrite to the backend), on the
    // server AND in the browser. Using baseUrl here made server HTML and client render
    // disagree (absolute backend URL vs proxy path) and caused a hydration error.
    if (fileId) return `/api/insights-proxy${API_PREFIX}/documents/${fileId}`;
    return fallbackUrl || "";
  }

  async fetchApi(endpoint: string, options: any = {}) {
    const url = `${this.baseUrl}${API_PREFIX}${endpoint}`;
    const cacheKey = `${url}:${options.method || "GET"}:${JSON.stringify(options.body || "")}`;

    // 1. Check in-memory global server cache
    const cachedItem = globalServerCache.get(cacheKey);
    if (cachedItem && Date.now() - cachedItem.timestamp < SERVER_CACHE_TTL) {
      return cachedItem.data;
    }

    // 2. Check instance cache
    const instCache = this.cache.get(cacheKey);
    if (instCache && Date.now() - instCache.timestamp < SERVER_CACHE_TTL) {
      return instCache.data;
    }

    // 3. Dedupe in-flight requests
    if (globalPendingRequests.has(cacheKey)) {
      return globalPendingRequests.get(cacheKey);
    }
    if (this.pendingRequests.has(cacheKey)) {
      return this.pendingRequests.get(cacheKey);
    }

    const requestPromise = fetch(url, {
      ...options,
      signal: AbortSignal.timeout(15000),
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      next: { revalidate: 60 }
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          const error: Error & { status?: number } = new Error(errorData.detail || `API error: ${response.status}`);
          error.status = response.status;
          throw error;
        }

        const data = await response.json();
        const cacheEntry = { data, timestamp: Date.now() };
        globalServerCache.set(cacheKey, cacheEntry);
        this.cache.set(cacheKey, cacheEntry);
        globalPendingRequests.delete(cacheKey);
        this.pendingRequests.delete(cacheKey);
        return data;
      })
      .catch((err) => {
        globalPendingRequests.delete(cacheKey);
        this.pendingRequests.delete(cacheKey);
        if (options.throwError) throw err;
        return null;
      });

    globalPendingRequests.set(cacheKey, requestPromise);
    this.pendingRequests.set(cacheKey, requestPromise);
    return requestPromise;
  }

  async getSections() {
    return this.fetchApi(`/public/${this.companyId}/sections`);
  }

  async getCategories(sectionSlug: string) {
    return this.fetchApi(
      `/public/${this.companyId}/categories?section_slug=${sectionSlug}`,
    );
  }

  async getContent(params: any = {}) {
    const queryParams = new URLSearchParams({
      skip: (params.skip || 0).toString(),
      limit: (params.limit || 20).toString(),
      ...(params.section_slug && { section_slug: params.section_slug }),
      ...(params.category_slug && { category_slug: params.category_slug }),
    }).toString();

    return this.fetchApi(`/public/${this.companyId}/content?${queryParams}`);
  }

  /**
   * With `throwError`, a failed request (timeout, 5xx, network) throws instead of
   * returning null, so callers can tell "backend down" apart from "no such post"
   * (a 404, which throws an error with `status === 404`).
   */
  async getContentById(contentId: string, opts: { throwError?: boolean } = {}) {
    return this.fetchApi(`/public/content/${contentId}`, opts.throwError ? { throwError: true } : {});
  }

  async registerLike(postId: string): Promise<{ success: boolean; liked?: boolean; likes?: number }> {
    const url = `${this.baseUrl}${API_PREFIX}/public/content/${postId}/like`;
    try {
      const res = await fetch(url, {
        method: "POST"
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return {
          success: true,
          liked: data.liked,
          likes: typeof data.likes === "number" ? data.likes : undefined
        };
      }
      return { success: false };
    } catch {
      return { success: false };
    }
  }

  async subscribe(email: string, sections: string[] = [], categories: string[] = []) {
    return this.fetchApi(`/public/subscribe`, {
      method: "POST",
      body: JSON.stringify({
        email,
        company_id: this.companyId,
        sections,
        categories,
      }),
      throwError: true,
    });
  }

  async getSubscriberPreferences(email: string) {
    return this.fetchApi(
      `/public/subscriber-preferences?email=${encodeURIComponent(email)}&company_id=${this.companyId}`,
    );
  }

  private async fetchAllPostsUncached(): Promise<TransformedPost[]> {
    const pageSize = 50;
    const firstPage = await this.getContent({ skip: 0, limit: pageSize });
    if (!firstPage || !Array.isArray(firstPage.items) || firstPage.items.length === 0) {
      return [];
    }

    const rawItems: any[] = [...firstPage.items];
    const total = typeof firstPage.total === "number" ? firstPage.total : null;
    let nextSkip = pageSize;

    if (total !== null && total > pageSize) {
      const offsets: number[] = [];
      for (let s = pageSize; s < total; s += pageSize) {
        offsets.push(s);
      }
      // Fetch remaining pages in bounded batches so large archives load quickly without overloading the API.
      const batchSize = 6;
      for (let i = 0; i < offsets.length; i += batchSize) {
        const batch = offsets.slice(i, i + batchSize);
        const pages = await Promise.all(
          batch.map((skipOffset) => this.getContent({ skip: skipOffset, limit: pageSize }))
        );
        for (const page of pages) {
          if (page?.items?.length) {
            rawItems.push(...page.items);
          }
        }
      }
      nextSkip = offsets[offsets.length - 1] + pageSize;
    }

    // Also advance past any overflow items if total wasn't returned or grew during pagination.
    if (total === null ? firstPage.items.length === pageSize : rawItems.length >= total && total % pageSize === 0) {
      while (true) {
        const page = await this.getContent({ skip: nextSkip, limit: pageSize });
        if (!page?.items?.length) break;
        rawItems.push(...page.items);
        if (page.items.length < pageSize) break;
        nextSkip += pageSize;
      }
    }

    const seenIds = new Set<string>();
    const posts: TransformedPost[] = [];
    for (const item of rawItems) {
      if (!isPublishedPost(item)) continue;
      const id = String(item.id || item._id || "");
      if (id && seenIds.has(id)) continue;
      if (id) seenIds.add(id);
      posts.push(this.transformContent(item));
    }

    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async getAllPosts(limit?: number): Promise<TransformedPost[]> {
    const cacheKey = `${this.baseUrl}:__all_posts__:${this.companyId}`;
    const cached = globalServerCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < SERVER_CACHE_TTL) {
      const list = cached.data as TransformedPost[];
      return typeof limit === "number" && limit > 0 ? list.slice(0, limit) : list;
    }

    let pending = globalPendingRequests.get(cacheKey);
    if (!pending) {
      pending = this.fetchAllPostsUncached()
        .then((posts) => {
          if (posts.length > 0) {
            globalServerCache.set(cacheKey, { data: posts, timestamp: Date.now() });
          }
          globalPendingRequests.delete(cacheKey);
          return posts;
        })
        .catch((err) => {
          console.error("Error fetching all posts:", err);
          globalPendingRequests.delete(cacheKey);
          return [] as TransformedPost[];
        });
      globalPendingRequests.set(cacheKey, pending);
    }

    const allPosts = (await pending) as TransformedPost[];
    return typeof limit === "number" && limit > 0 ? allPosts.slice(0, limit) : allPosts;
  }

  transformContent(backendContent: any, section: any = null, category: any = null): TransformedPost {
    const renderedContent = this.renderBlocks(backendContent.blocks);
    const words = (renderedContent || "").trim().split(/\s+/).filter(Boolean).length;
    
    let computedReadTime = 4;
    if (backendContent.stats?.read_time && typeof backendContent.stats.read_time === "number" && backendContent.stats.read_time > 0) {
      computedReadTime = backendContent.stats.read_time;
    } else if (words > 0) {
      computedReadTime = Math.max(1, Math.ceil(words / 200));
    } else if (backendContent.subtitle) {
      const subWords = backendContent.subtitle.trim().split(/\s+/).filter(Boolean).length;
      computedReadTime = Math.max(2, Math.ceil(subWords / 25));
    }

    let formattedDate = "";
    try {
      const dateVal = backendContent.published_at || backendContent.created_at;
      const d = new Date(dateVal);
      if (dateVal && !isNaN(d.getTime())) {
        formattedDate = d.toISOString().split("T")[0];
      } else {
        formattedDate = new Date().toISOString().split("T")[0];
      }
    } catch (e) {
      formattedDate = new Date().toISOString().split("T")[0];
    }

    const sectionName = section?.name || backendContent.section?.name || backendContent.section_name || "";
    const sectionSlug = section?.slug || backendContent.section?.slug || backendContent.section_slug || getSectionSlug(sectionName);

    const categoryName = category?.name || backendContent.category?.name || backendContent.category_name || "";
    const categorySlug = category?.slug || backendContent.category?.slug || backendContent.category_slug || getCategorySlug(categoryName);

    const titleSlugRaw = slugify(backendContent.title || "");
    const maxTitleLen = Math.max(15, 45 - (categorySlug ? categorySlug.length : 15));
    let titleSlug = titleSlugRaw;
    if (titleSlugRaw.length > maxTitleLen) {
      titleSlug = titleSlugRaw.substring(0, maxTitleLen);
      const lastHyphen = titleSlug.lastIndexOf("-");
      if (lastHyphen > 8) {
        titleSlug = titleSlug.substring(0, lastHyphen);
      }
    }
    const combinedSlug = titleSlug ? `${titleSlug}-${backendContent.id}` : backendContent.id;

    return {
      id: backendContent.id,
      slug: combinedSlug,
      title: backendContent.title,
      section: {
        name: sectionName,
        slug: sectionSlug,
      },
      category: {
        name: categoryName,
        slug: categorySlug,
      },
      excerpt: backendContent.subtitle || this.extractExcerpt(backendContent.blocks),
      image: backendContent.cover_image_id
        ? this.getImageUrl(backendContent.cover_image_id)
        : null,
      content: renderedContent,
      date: formattedDate,
      author: backendContent.author?.name || "Devopstrio MSP Engineering",
      readTime: computedReadTime,
      tags: backendContent.tags || [],
      views: backendContent.stats?.views || 0,
      likes: backendContent.like_count ?? backendContent.stats?.likes ?? 0,
      comments: backendContent.stats?.comments || 0,
      featured: backendContent.settings?.is_featured || false,
      rawBlocks: backendContent.blocks
    };
  }

  extractExcerpt(blocks: any[]) {
    if (!blocks || blocks.length === 0) return "";
    const textBlock = blocks.find((b: any) =>
      ["text", "heading", "subheading"].includes(b.type),
    );

    if (textBlock?.data?.value) {
      const text = textBlock.data.value.replace(/[#*`]/g, "").trim();
      return text.length > 150 ? text.substring(0, 150) + "..." : text;
    }

    return "Explore technical insights, architectural guides, and managed cloud practices from Devopstrio MSP specialists.";
  }

  renderBlocks(blocks: any[]) {
    if (!blocks || blocks.length === 0) return "";

    return blocks
      .map((block: any) => {
        const d = block?.data || {};
        switch (block.type) {
          case "heading":
            return `# ${d.value || ""}`;
          case "subheading":
            return `## ${d.value || ""}`;
          case "text":
          case "paragraph":
            return d.value || "";
          case "quote":
            return d.author ? `> ${d.value || ""}\n> — ${d.author}` : `> ${d.value || ""}`;
          case "pull-quote":
            return `>> ${d.value || ""}`;
          case "callout":
            return `Note: ${d.value || ""}`;
          case "code":
            return `\`\`\`${d.language || "javascript"}\n${d.value || ""}\n\`\`\``;
          case "cta":
            return `[${d.label || "Learn More"}](${d.url || ""})`;
          case "divider":
            return "---";
          case "list":
          case "bullet-list":
            return (d.items || []).map((item: string) => `- ${item}`).join("\n");
          case "numbered-list":
            return (d.items || [])
              .map((item: string, i: number) => `${i + 1}. ${item}`)
              .join("\n");
          case "image":
            return `![${d.alt || "image"}](${this.baseUrl}${API_PREFIX}/images/${d.file_id})`;
          case "video":
          case "embed":
            return d.url || "";
          case "document": {
            const docUrl = d.file_id
              ? `${this.baseUrl}${API_PREFIX}/documents/${d.file_id}`
              : d.url;
            return `[📁 Download ${d.title || "Document"}](${docUrl})`;
          }
          default:
            return d.value || "";
        }
      })
      .join("\n\n");
  }
}

export const insightsApi = new InsightsApiService();
