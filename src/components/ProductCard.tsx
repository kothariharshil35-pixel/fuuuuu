import { FurniturePiece } from '../types/catalogue';
import { buildGalleryUrl, buildPieceUrl, navigateTo } from '../lib/router';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './MotionPrimitives';

interface ProductCardProps {
  piece: FurniturePiece;
  index: number;
  selectedFinish: string;
  onSelectFinish: (finishName: string) => void;
  quoteQty: number;
  onAddToQuote: () => void;
}

export function ProductCard({
  piece,
  index,
  selectedFinish,
  onSelectFinish,
  quoteQty,
  onAddToQuote,
}: ProductCardProps) {
  const inQuote = quoteQty > 0;
  const pieceUrl = buildPieceUrl(piece.slug);
  const plateUrl = buildGalleryUrl(piece.imageSlug);

  return (
    <TiltCard
      maxTilt={4}
      style={{ animationDelay: `${index * 65}ms` }}
      className="reveal-card group bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden flex flex-col h-full hover:border-light-primary"
    >
      <div className="aspect-[4/3] bg-light-surface-container-low overflow-hidden relative">
        <a
          href={pieceUrl}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(pieceUrl);
          }}
          aria-label={`View ${piece.name} page`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-light-primary"
        >
          <ResilientImage
            src={piece.img}
            alt={piece.alt}
            fallbackLabel={piece.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />
        </a>
        <span className="absolute top-3 left-3 px-2 py-0.5 rounded-sm bg-light-surface/92 border border-light-outline-variant font-mono text-mono-sm text-light-on-surface pointer-events-none">
          {piece.category}
        </span>
        <a
          href={plateUrl}
          onClick={(e) => {
            e.preventDefault();
            navigateTo(plateUrl);
          }}
          aria-label={`Open full photo plate for ${piece.name}`}
          className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-sm bg-light-surface/92 border border-light-outline-variant font-mono text-[11px] text-light-on-surface hover:border-light-primary hover:text-light-primary opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200"
        >
          Open Plate
        </a>
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <header className="flex items-baseline justify-between gap-2">
            <h3 className="font-body text-title-md font-semibold text-light-on-surface">
              <a
                href={pieceUrl}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(pieceUrl);
                }}
                className="hover:text-light-primary transition-colors"
              >
                {piece.name}
              </a>
            </h3>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
              {piece.lead}
            </span>
          </header>

          <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums text-balance">
            {piece.dims} · {piece.materialLabel}
          </p>

          <div
            className="flex items-center gap-2 pt-1.5"
            role="group"
            aria-label={`Finish swatches for ${piece.name}`}
          >
            {piece.swatches.map((swatch) => {
              const isSelected = selectedFinish === swatch.name;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  aria-label={`${swatch.name}${isSelected ? ' (selected)' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectFinish(swatch.name)}
                  className={`w-4.5 h-4.5 rounded-xs ${swatch.colorClass} border transition-transform duration-150 hover:scale-115 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'ring-1 ring-offset-1 ring-light-primary border-light-primary'
                      : 'border-light-outline-variant'
                  }`}
                />
              );
            })}
            <span className="font-mono text-mono-sm text-light-on-surface-variant ml-1 truncate">
              {selectedFinish}
            </span>
          </div>
        </div>

        <footer className="flex items-center justify-between gap-2 pt-3 border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onAddToQuote}
            className={`btn-sheen inline-flex items-center justify-center px-3.5 py-2 min-h-[38px] rounded-sm font-body text-label-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
              inQuote
                ? 'bg-light-primary-container text-light-on-primary hover:bg-light-primary'
                : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            }`}
          >
            {inQuote ? `Added (${quoteQty})` : 'Add to Quote'}
          </button>

          <a
            href={pieceUrl}
            onClick={(e) => {
              e.preventDefault();
              navigateTo(pieceUrl);
            }}
            className="ink-underline inline-flex items-center justify-center px-2 py-2 min-h-[38px] rounded-sm text-light-on-surface-variant font-body text-label-sm font-semibold whitespace-nowrap shrink-0 hover:text-light-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            Inspect Specs
          </a>
        </footer>
      </div>
    </TiltCard>
  );
}
