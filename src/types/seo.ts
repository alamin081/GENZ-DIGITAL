export interface PageMetadataInput {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly keywords?: readonly string[];
  readonly noIndex?: boolean;
  readonly openGraphType?: "website" | "article";
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
  readonly authors?: readonly string[];
  readonly section?: string;
  readonly tags?: readonly string[];
  readonly openGraphImage?: {
    readonly url: string;
    readonly alt: string;
    readonly width?: number;
    readonly height?: number;
  };
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}
