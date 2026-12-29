import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  LOOPY_MOON_COLLAGE_SRC,
  LOOPY_PORTRAIT_SRC,
} from '../data/emoticons';

interface GalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GalleryModal({ isOpen, onClose }: GalleryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Loopy keepsake photo gallery"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#321221]/65 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[740px] rounded-[24px] border border-[#F2CFD9] bg-[#FFFCFD] p-5 shadow-2xl sm:p-7"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-[#4A1D32]">
            Loopy Keepsake Photos
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo gallery"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5A263D] transition-colors hover:bg-[#FCE6EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A62C5C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <figure className="flex flex-col gap-2">
            <div className="overflow-hidden rounded-2xl border border-[#F2D5DF] bg-[#FFE6F0]">
              <img
                src={LOOPY_PORTRAIT_SRC}
                alt="Loopy winking with a finger heart in a pastel pink room"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <figcaption className="text-center text-xs text-[#6E3D53]">
              Heart Wink Loopy · Sending love daily
            </figcaption>
          </figure>

          <figure className="flex flex-col gap-2">
            <div className="overflow-hidden rounded-2xl border border-[#F2D5DF] bg-[#FFF5F9]">
              <img
                src={LOOPY_MOON_COLLAGE_SRC}
                alt="All seven Loopy expressions peeking around a pink moon"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover object-right"
              />
            </div>
            <figcaption className="text-center text-xs text-[#6E3D53]">
              Moon Collage · All 7 dancing expressions
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
