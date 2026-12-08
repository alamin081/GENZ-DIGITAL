import type { ArticleSummary } from "./content";
import type { ServiceSlug } from "./service";

export type BlogCategorySlug =
  | "software-engineering"
  | "artificial-intelligence"
  | "ai-automation"
  | "computer-vision"
  | "video-analytics"
  | "it-infrastructure"
  | "data-center-technology"
  | "cctv-surveillance"
  | "access-control"
  | "iot-smart-automation"
  | "cybersecurity"
  | "technology-trends";

export interface BlogCategory {
  readonly slug: BlogCategorySlug;
  readonly label: string;
  readonly description: string;
  readonly seoDescription: string;
  readonly divisionSlug: ServiceSlug;
  readonly primaryServiceHref: string;
  readonly primaryServiceLabel: string;
}

export interface BlogAuthor {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly division: string;
  readonly bio: string;
}

export interface BlogTocItem {
  readonly id: string;
  readonly text: string;
  readonly level: 2 | 3;
}

export interface BlogServiceRef {
  readonly divisionSlug: ServiceSlug;
  readonly serviceSlug: string;
}

export type MdxBlock =
  | { readonly type: "heading"; readonly level: 2 | 3; readonly id: string; readonly text: string }
  | { readonly type: "paragraph"; readonly text: string }
  | { readonly type: "list"; readonly ordered: boolean; readonly items: readonly string[] }
  | { readonly type: "blockquote"; readonly text: string }
  | {
      readonly type: "callout";
      readonly variant: "note" | "tip" | "important";
      readonly title: string;
      readonly body: string;
    }
  | { readonly type: "code"; readonly language: string; readonly code: string }
  | { readonly type: "table"; readonly headers: readonly string[]; readonly rows: readonly (readonly string[])[] }
  | { readonly type: "hr" };

export interface BlogPost extends ArticleSummary {
  readonly canonicalPath: string;
  readonly categorySlug: BlogCategorySlug;
  readonly secondaryCategories: readonly BlogCategorySlug[];
  readonly tags: readonly string[];
  readonly authorId: string;
  readonly author: BlogAuthor;
  readonly featured?: boolean;
  readonly featuredImage: {
    readonly src: string;
    readonly alt: string;
    readonly caption: string;
  };
  readonly seo: {
    readonly title: string;
    readonly description: string;
    readonly keywords: readonly string[];
  };
  readonly toc: readonly BlogTocItem[];
  readonly blocks: readonly MdxBlock[];
  readonly relatedServices: readonly BlogServiceRef[];
  readonly wordCount: number;
}
