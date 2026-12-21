import { JournalArticle, JournalTopic } from '../types/catalogue';

export const JOURNAL_TOPICS: { value: 'all' | JournalTopic; label: string }[] = [
  { value: 'all', label: 'All Essays' },
  { value: 'Joinery', label: 'Joinery' },
  { value: 'Materials', label: 'Materials' },
  { value: 'Textiles', label: 'Textiles' },
  { value: 'Interiors', label: 'Interiors' },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'mortise-and-tenon-joinery',
    coverSlug: 'wedged-mortise-tenon-joinery',
    title: 'The Quiet Geometry of Wedged Tenons',
    subtitle: 'Why we cut exposed hardwood joints instead of hiding steel brackets beneath the tabletop.',
    topic: 'Joinery',
    date: 'March 14, 2026',
    readTime: '6 min read',
    author: 'Henrik Dalgaard',
    authorRole: 'Lead Joiner, Copenhagen',
    coverImg: '/images/wedged-mortise-tenon-joinery.jpg',
    coverAlt: 'Craftsman hand-fitting wedged mortise-and-tenon solid walnut joinery with a chisel on a timber workbench',
    excerpt:
      'Every dining table in our workshop carries structural tension across generations. Here is how wedged through-tenons lock timber cleanly as seasons shift.',
    relatedPieceIds: ['soren', 'arlo'],
    body: [
      {
        type: 'paragraph',
        text: 'Flip most mass-produced dining tables upside down and you will find stamped steel plates, hex bolts, and threaded inserts fighting against a material that refuses to stop moving. Solid hardwood swells slightly across its grain during humid summers and contracts again in heated winters. Rigid metal fights that rhythm until fasteners loosen and legs develop a subtle wobble.',
      },
      {
        type: 'heading',
        text: 'Locking the leg without freezing the grain',
      },
      {
        type: 'paragraph',
        text: 'A wedged through-tenon treats wood on its own terms. By cutting the mortise slightly splayed at the exterior face and driving twin contrasting hardwood wedges down the kerfs of the tenon, the joint forms a mechanical dovetail. Pulling the rail back out becomes geometrically impossible—even before a single drop of glue cures.',
      },
      {
        type: 'quote',
        text: 'Good joinery never shouts for attention at dinner. It simply keeps the table utterly still for the next eighty years.',
        attribution: 'Henrik Dalgaard — Copenhagen Joinery Floor',
      },
      {
        type: 'specList',
        title: 'Workshop Tolerance Notes',
        items: [
          { label: 'Moisture target at assembly', value: '6.8% – 7.4%' },
          { label: 'Mortise shoulder angle', value: '1.5° undercut' },
          { label: 'Wedge species contrast', value: 'White oak in walnut' },
          { label: 'Top expansion clearance', value: '6 mm elongated slots' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Because every joint stays visible as a quiet square end-grain detail flush against the apron or top, it also acts as an honest signature of how the piece was built. Years from now, a restorer can read the exact geometry at a glance and refinish the table without sacrificing its frame.',
      },
    ],
  },
  {
    slug: 'selecting-single-log-walnut',
    coverSlug: 'kiln-dried-walnut-slabs',
    title: 'Reading the Grain: Inside Our Kiln & Single-Log Selection',
    subtitle: 'How consecutive flitches from one Appalachian walnut trunk keep color harmony across wide dining tops.',
    topic: 'Materials',
    date: 'February 28, 2026',
    readTime: '5 min read',
    author: 'Maren Solberg',
    authorRole: 'Timber Director, Portland',
    coverImg: '/images/kiln-dried-walnut-slabs.jpg',
    coverAlt: 'Stacks of book-matched kiln-dried American walnut planks resting inside a sunlit timber workshop',
    excerpt:
      'Uniform walnut does not exist in nature—only careful matching does. Follow our air-drying and kiln cycle before a single slab touches the planer.',
    relatedPieceIds: ['kyoto', 'soren', 'arlo'],
    body: [
      {
        type: 'paragraph',
        text: 'Commercial lumber yards sort boards by grade and width, mixing trees harvested hundreds of miles apart into a single bundle. When joined edge-to-edge under clear matte oil, mismatched boards often stripe abruptly between purple-brown heartwood and warm olive tones.',
      },
      {
        type: 'heading',
        text: 'Patience before machining',
      },
      {
        type: 'paragraph',
        text: 'We buy entire boules—whole walnut logs sawn sequentially and re-stacked in the exact order they fell. After eighteen months of covered air drying in Oregon’s mild seasons, each stack enters our solar-assisted dehumidification kiln. Stepping moisture down slowly preserves the deep natural chocolate hues that high-temperature steam kilns often wash out.',
      },
      {
        type: 'quote',
        text: 'A single log tells one uninterrupted story across a credenza front. Book-matching lets the grain wrap around corners like fabric.',
        attribution: 'Maren Solberg — Portland Timber Yard',
      },
      {
        type: 'specList',
        title: 'Boule Preparation Sequence',
        items: [
          { label: 'Air-dry seasoning', value: '14–18 months under cover' },
          { label: 'Final kiln stabilization', value: '38 days gentle ramp' },
          { label: 'Minimum slab thickness', value: '38 mm rough-sawn' },
          { label: 'Surface protection', value: 'Zero-VOC cold-pressed linseed' },
        ],
      },
      {
        type: 'paragraph',
        text: 'When you request a custom quote for a Soren Dining Table or Kyoto Credenza, we photograph the exact flitch reserved for your order so you can review cathedral grain patterns and sapwood placement before our joiners make the first crosscut.',
      },
    ],
  },
  {
    slug: 'unbleached-belgian-linen',
    coverSlug: 'unbleached-belgian-flax-linen',
    title: 'Why We Leave Our Belgian Flax Unbleached',
    subtitle: 'Heavyweight 540 gsm flax woven in West Flanders gives seating warmth, texture, and graceful aging.',
    topic: 'Textiles',
    date: 'February 11, 2026',
    readTime: '4 min read',
    author: 'Claire Vermeulen',
    authorRole: 'Textile Specialist',
    coverImg: '/images/unbleached-belgian-flax-linen.jpg',
    coverAlt: 'Draped heavyweight unbleached Belgian flax linen next to smoothed smoked oak timber on travertine',
    excerpt:
      'Optical brighteners flatten the soul out of natural linen. Leaving flax in its raw harvest color ties upholstery seamlessly to oiled oak and honed stone.',
    relatedPieceIds: ['vesper', 'oslo'],
    body: [
      {
        type: 'paragraph',
        text: 'The hue of unbleached Belgian linen shifts slightly with every harvest—echoing late-summer rain, dew-retting fields, and soil mineral content along the Lys river. Rather than bleaching that nuance back to stark paper white, we weave our upholstery directly in raw flax tone.',
      },
      {
        type: 'heading',
        text: 'Heavy drape meets daily living',
      },
      {
        type: 'paragraph',
        text: 'At 540 grams per square meter, the cloth has enough density to hold crisp tailored French seams on the Vesper sofa while softening rapidly where hands and shoulders rest. Over years of daylight, natural flax grows smoother and subtly lighter without losing tensile strength.',
      },
      {
        type: 'specList',
        title: 'Textile Characteristics',
        items: [
          { label: 'Fabric weight', value: '540 gsm heavyweight weave' },
          { label: 'Abrasion rating', value: '48,000 Martindale rubs' },
          { label: 'Chemical finishing', value: 'None — unbleached & uncoated' },
          { label: 'Removable slipcovers', value: 'Concealed cotton zips' },
        ],
      },
      {
        type: 'paragraph',
        text: 'Because our Sample Swatch Box ships directly from offcuts of the current mill run, you can hold the exact linen weave next to your wall plaster and flooring before committing to a sofa build.',
      },
    ],
  },
  {
    slug: 'lighting-the-dining-room',
    coverSlug: 'smoked-ash-pendant-at-dusk',
    title: 'Warm Diffusion: Turning Solid Ash & Pleated Linen for Dining',
    subtitle: 'Balancing glare-free illumination with tactile shadows over walnut tables after dusk.',
    topic: 'Interiors',
    date: 'January 24, 2026',
    readTime: '5 min read',
    author: 'Kenji Takahashi',
    authorRole: 'Lighting & Turning Workshop',
    coverImg: '/images/smoked-ash-pendant-at-dusk.jpg',
    coverAlt: 'Warm hand-turned smoked ash and pleated linen pendant suspended over a solid walnut dining table at dusk',
    excerpt:
      'Harsh recessed downlights strip the warmth from oiled timber. Hanging a wide pleated diffuser 72 cm above the tabletop restores depth and intimacy.',
    relatedPieceIds: ['nara', 'soren'],
    body: [
      {
        type: 'paragraph',
        text: 'People spend months choosing the perfect solid walnut dining table and then accidentally flatten every grain contour beneath bright ceiling cans. Direct overhead glare throws sharp reflections across wine glasses and erases the quiet softness of natural plaster walls.',
      },
      {
        type: 'heading',
        text: 'Height, angle, and filament warmth',
      },
      {
        type: 'paragraph',
        text: 'We designed the Nara Turned Pendant with a wide 48 cm conical skirt so light pours generously down across dinnerware while filtering sideways through knife-pleated linen. Suspended 70 to 76 cm above the tabletop, the bottom rim sits cleanly below seated eye level—no exposed bulb ever interrupts conversation.',
      },
      {
        type: 'quote',
        text: 'When timber is lit from the side and below eye level at 2700 Kelvin, walnut feels almost velvety to the eye.',
        attribution: 'Kenji Takahashi — Lighting Workshop',
      },
      {
        type: 'specList',
        title: 'Dining Placement Guide',
        items: [
          { label: 'Recommended hanging height', value: '70–76 cm above tabletop' },
          { label: 'Bulb temperature', value: '2400K – 2700K dimmable LED' },
          { label: 'Shade diameter', value: '48 cm pleated Belgian linen' },
          { label: 'Cord material', value: 'Braided flax, field adjustable' },
        ],
      },
    ],
  },
];
