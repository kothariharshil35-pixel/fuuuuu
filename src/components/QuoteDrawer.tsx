import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { FurniturePiece, QuoteItem } from '../types/catalogue';
import { ResilientImage } from './ResilientImage';

interface QuoteDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: QuoteItem[];
  pieces: FurniturePiece[];
  swatchBoxIncluded: boolean;
  onToggleSwatchBox: () => void;
  onUpdateQty: (pieceId: string, finishName: string, delta: number) => void;
  onRemoveItem: (pieceId: string, finishName: string) => void;
  onClearQuote: () => void;
}

interface SubmittedQuote {
  refCode: string;
  name: string;
  email: string;
  totalPieces: number;
  swatchBoxIncluded: boolean;
}

export function QuoteDrawer({
  isOpen,
  onClose,
  items,
  pieces,
  swatchBoxIncluded,
  onToggleSwatchBox,
  onUpdateQty,
  onRemoveItem,
  onClearQuote,
}: QuoteDrawerProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedQuote | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setSubmitted({
      refCode: `AL-2026-${randomNum}`,
      name: fullName.trim(),
      email: email.trim(),
      totalPieces: totalCount,
      swatchBoxIncluded,
    });
  };

  const handleStartNew = () => {
    setSubmitted(null);
    setFullName('');
    setEmail('');
    setNotes('');
    onClearQuote();
  };

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-40 bg-light-on-surface/40 backdrop-blur-[1px] flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="animate-drawer-in w-full max-w-md bg-light-surface border-l border-light-outline-variant h-full flex flex-col shadow-xl"
      >
        <div className="p-6 border-b border-light-outline-variant flex items-start justify-between gap-4">
          <div>
            <h2
              id="drawer-title"
              className="font-headline text-headline-md text-light-on-surface font-normal leading-tight"
            >
              Workshop Quote List
            </h2>
            <p className="font-mono text-mono-sm text-light-on-surface-variant mt-1">
              Itemized pricing &amp; lead-time estimate within 24h
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote drawer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-body text-label-sm font-semibold text-light-on-surface">
                Selected Pieces
              </span>
              {totalCount > 0 && (
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                </span>
              )}
            </div>

            {items.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant bg-light-surface-container-low border border-light-outline-variant rounded-sm p-4">
                Your quote list is empty. Add pieces from the catalogue to request pricing, or
                submit custom dimensions below.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {items.map((item) => {
                  const piece = pieces.find((p) => p.id === item.pieceId);
                  if (!piece) return null;
                  return (
                    <div
                      key={`${item.pieceId}-${item.finishName}`}
                      className="flex items-center justify-between gap-3 p-3 bg-light-surface-container-low border border-light-outline-variant rounded-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-14 h-14 rounded-xs overflow-hidden bg-light-surface-container shrink-0">
                          <ResilientImage
                            src={piece.img}
                            alt={piece.name}
                            fallbackLabel={piece.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="font-body text-label-lg font-semibold text-light-on-surface truncate">
                            {piece.name}
                          </div>
                          <div className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                            {item.finishName}
                          </div>
                          <div className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                            {piece.lead} · {piece.sku}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.pieceId, item.finishName)}
                          aria-label={`Remove ${piece.name} (${item.finishName})`}
                          className="text-light-on-surface-variant hover:text-accent p-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="inline-flex items-center border border-light-outline-variant bg-light-surface-container-lowest rounded-xs">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.pieceId, item.finishName, -1)}
                            aria-label={`Decrease quantity of ${piece.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono text-mono-sm tabular-nums text-light-on-surface">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.pieceId, item.finishName, 1)}
                            aria-label={`Increase quantity of ${piece.name}`}
                            className="w-7 h-7 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 border-t border-light-outline-variant pt-6"
            >
              <h3 className="font-body text-title-md font-semibold text-light-on-surface">
                Project Details
              </h3>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-sm font-semibold text-light-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Clara Lindqvist"
                  className="w-full px-3.5 py-2.5 min-h-[42px] rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-sm font-semibold text-light-on-surface">
                  Email address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="clara@studio.com"
                  className="w-full px-3.5 py-2.5 min-h-[42px] rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-label-sm font-semibold text-light-on-surface">
                  Custom sizing or finish notes
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., 240 cm table length, include timber swatch box..."
                  className="w-full px-3.5 py-2.5 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary resize-none"
                />
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer py-1 select-none">
                <input
                  type="checkbox"
                  checked={swatchBoxIncluded}
                  onChange={onToggleSwatchBox}
                  className="mt-0.5 w-4 h-4 rounded-xs border border-light-outline accent-light-primary cursor-pointer"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  Include complimentary timber &amp; linen swatch box
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-body text-label-lg font-semibold hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
              >
                Submit Quote Inquiry
              </button>
            </form>
          ) : (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-accent">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-body text-title-md font-semibold text-light-on-surface">
                  Inquiry Received
                </span>
              </div>
              <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                Reference: {submitted.refCode}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Thank you, {submitted.name}. Our joinery desk has logged{' '}
                {submitted.totalPieces > 0
                  ? `${submitted.totalPieces} selected ${submitted.totalPieces === 1 ? 'piece' : 'pieces'}`
                  : 'your custom inquiry'}
                {submitted.swatchBoxIncluded ? ' along with a sample swatch box' : ''} and will send
                an itemized workshop quote to <span className="text-light-on-surface">{submitted.email}</span>{' '}
                within one business day.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-sm bg-light-primary text-light-on-primary font-body text-label-sm font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Continue Browsing
                </button>
                <button
                  type="button"
                  onClick={handleStartNew}
                  className="px-3 py-2 rounded-sm text-light-on-surface-variant font-body text-label-sm font-semibold hover:text-light-primary transition-colors cursor-pointer"
                >
                  Clear List
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
