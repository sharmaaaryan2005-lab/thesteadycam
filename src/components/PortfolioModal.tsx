import { useEffect } from 'react';
import { ArrowUpRight, Film, X } from 'lucide-react';

export interface PortfolioSlot {
  id: string;
  title: string;
  category: string;
  format: string;
  note: string;
}

interface PortfolioModalProps {
  slot: PortfolioSlot | null;
  onClose: () => void;
  instagramUrl: string;
}

export function PortfolioModal({ slot, onClose, instagramUrl }: PortfolioModalProps) {
  useEffect(() => {
    if (!slot) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slot, onClose]);

  if (!slot) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#131820] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-medium text-[#9BA3B4]">
            <span>{slot.id}</span>
            <span aria-hidden="true">·</span>
            <span>{slot.category}</span>
            <span aria-hidden="true">·</span>
            <span>{slot.format}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#9BA3B4] transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#1C2128] p-6 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#0D1117]/80 text-[#9BA3B4]">
              <Film className="h-5 w-5" />
            </div>
            <p className="font-display text-base font-semibold text-white">{slot.title}</p>
            <p className="mt-1.5 max-w-xs text-sm text-[#9BA3B4]">{slot.note}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 id="portfolio-modal-title" className="font-display text-lg font-semibold text-white">
                Want a Reel in this format?
              </h3>
              <p className="mt-1 text-sm text-[#9BA3B4]">
                Start with your first studio Reel for ₹999.
              </p>
            </div>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2F6BFF] px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2459DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6BFF]"
            >
              <span>DM @thesteadycam</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
