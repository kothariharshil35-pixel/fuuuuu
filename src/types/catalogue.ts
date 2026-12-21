export type PieceCategory = 'Dining' | 'Seating' | 'Storage' | 'Lighting';

export type CategoryFilter = 'all' | PieceCategory;

export type MaterialKey = 'Walnut' | 'Oak' | 'Linen' | 'Ash';

export interface FinishSwatch {
  name: string;
  colorClass: string;
}

export interface FurniturePiece {
  id: string;
  slug: string;
  imageSlug: string;
  sku: string;
  name: string;
  category: PieceCategory;
  materials: MaterialKey[];
  materialLabel: string;
  dims: string;
  lead: string;
  img: string;
  alt: string;
  desc: string;
  story: string[];
  swatches: FinishSwatch[];
  joineryNote: string;
  originNote: string;
  relatedArticleSlug: string;
}

export interface QuoteItem {
  pieceId: string;
  finishName: string;
  qty: number;
}

export type JournalTopic = 'Joinery' | 'Materials' | 'Textiles' | 'Interiors';

export type JournalContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string; attribution: string }
  | { type: 'specList'; title: string; items: { label: string; value: string }[] };

export interface JournalArticle {
  slug: string;
  coverSlug: string;
  title: string;
  subtitle: string;
  topic: JournalTopic;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  coverImg: string;
  coverAlt: string;
  excerpt: string;
  relatedPieceIds: string[];
  body: JournalContentBlock[];
}

export type GalleryCategory = 'Showroom' | 'Furniture' | 'Workshop' | 'Materials';

export interface GalleryPlate {
  slug: string;
  plateNumber: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  img: string;
  alt: string;
  subject: string;
  setting: string;
  lighting: string;
  materials: string;
  pieceSlug?: string;
  articleSlug?: string;
}
