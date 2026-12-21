import { GalleryCategory, GalleryPlate } from '../types/catalogue';
import { HERO_IMAGE, PIECES } from './pieces';
import { JOURNAL_ARTICLES } from './journal';

export const GALLERY_CATEGORIES: { value: 'all' | GalleryCategory; label: string }[] = [
  { value: 'all', label: 'All Plates' },
  { value: 'Showroom', label: 'Showroom' },
  { value: 'Furniture', label: 'Furniture' },
  { value: 'Workshop', label: 'Workshop' },
  { value: 'Materials', label: 'Materials' },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    slug: HERO_IMAGE.slug,
    plateNumber: '01',
    title: 'Sunlit Walnut Dining Showroom',
    caption:
      'The Soren Dining Set staged in morning north light against lime-washed plaster and pale oak flooring.',
    category: 'Showroom',
    img: HERO_IMAGE.src,
    alt: HERO_IMAGE.alt,
    subject: 'Soren Dining Table & Linen Seating',
    setting: 'Portland Daylight Showroom',
    lighting: 'Natural north-facing window light',
    materials: 'Solid American walnut, Belgian linen',
    pieceSlug: 'soren-dining-table',
  },
  ...PIECES.map((piece, idx): GalleryPlate => ({
    slug: piece.imageSlug,
    plateNumber: String(idx + 2).padStart(2, '0'),
    title: piece.name,
    caption: piece.desc,
    category: 'Furniture',
    img: piece.img,
    alt: piece.alt,
    subject: `${piece.name} (${piece.sku})`,
    setting: piece.category === 'Lighting' ? 'Dusk Interior Study' : 'Studio Daylight Set',
    lighting: 'Diffused architectural side light',
    materials: piece.materialLabel,
    pieceSlug: piece.slug,
    articleSlug: piece.relatedArticleSlug,
  })),
  ...JOURNAL_ARTICLES.map((article, idx): GalleryPlate => ({
    slug: article.coverSlug,
    plateNumber: String(idx + 8).padStart(2, '0'),
    title:
      idx === 0
        ? 'Wedged Mortise & Tenon Joinery'
        : idx === 1
          ? 'Kiln-Dried American Walnut Slabs'
          : idx === 2
            ? 'Unbleached Belgian Flax Linen'
            : 'Smoked Ash Pendant at Dusk',
    caption: article.subtitle,
    category: idx === 0 || idx === 3 ? 'Workshop' : 'Materials',
    img: article.coverImg,
    alt: article.coverAlt,
    subject: article.title,
    setting:
      idx === 0
        ? 'Copenhagen Joinery Bench'
        : idx === 1
          ? 'Portland Timber Yard'
          : idx === 2
            ? 'Material Library Table'
            : 'Evening Dining Room Study',
    lighting: idx === 3 ? 'Warm 2700K diffused glow at dusk' : 'Raking natural daylight',
    materials:
      idx === 0
        ? 'Solid walnut, white oak wedges'
        : idx === 1
          ? 'Appalachian walnut boules'
          : idx === 2
            ? '540 gsm Belgian flax, smoked oak'
            : 'Smoked ash, pleated Belgian linen',
    articleSlug: article.slug,
    pieceSlug:
      article.relatedPieceIds[0]
        ? PIECES.find((p) => p.id === article.relatedPieceIds[0])?.slug
        : undefined,
  })),
];
