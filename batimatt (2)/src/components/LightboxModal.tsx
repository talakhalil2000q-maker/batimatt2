import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryImage, Category } from '../types';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  ZoomIn,
  ZoomOut,
  Layers,
  CheckCircle2,
} from 'lucide-react';

interface LightboxModalProps {
  images: GalleryImage[];
  categories: Category[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  categories,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentImage = images[currentIndex];
  const categoryName =
    categories.find((c) => c.id === currentImage?.category_id)?.name || 'Gallery';

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, images.length]);

  if (!currentImage) return null;

  const handlePrev = () => {
    setIsZoomed(false);
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    onNavigate(prevIdx);
  };

  const handleNext = () => {
    setIsZoomed(false);
    const nextIdx = (currentIndex + 1) % images.length;
    onNavigate(nextIdx);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentImage.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentImage.url;
    link.download = `batimatt-${currentImage.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/90 backdrop-blur-md p-2 sm:p-6">
        {/* Background Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Lightbox Content Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-6xl h-full max-h-[92vh] flex flex-col justify-between bg-[#FAF9F6] border border-[#EAE7E2] shadow-2xl overflow-hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAE7E2] bg-white z-20">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 border border-[#EAE7E2] bg-[#FAF9F6] text-[#C5A059] text-xs font-semibold uppercase tracking-widest flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                {categoryName}
              </span>
              <span className="text-xs font-mono text-[#8C8376]">
                0{currentIndex + 1} / 0{images.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                className="p-2 border border-[#EAE7E2] bg-white text-[#1A1A1A] hover:bg-[#F3F1ED] transition-colors"
                title={isZoomed ? 'Zoom Out' : 'Zoom In'}
              >
                {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>

              <button
                onClick={handleShare}
                className="p-2 border border-[#EAE7E2] bg-white text-[#1A1A1A] hover:bg-[#F3F1ED] transition-colors relative"
                title="Copy Image URL"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-[#C5A059]" /> : <Share2 className="w-4 h-4" />}
                {copied && (
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] bg-[#1A1A1A] text-white px-2 py-0.5 whitespace-nowrap">
                    Link Copied!
                  </span>
                )}
              </button>

              <button
                onClick={handleDownload}
                className="p-2 border border-[#EAE7E2] bg-white text-[#1A1A1A] hover:bg-[#F3F1ED] transition-colors"
                title="Download Image"
              >
                <Download className="w-4 h-4" />
              </button>

              <button
                onClick={onClose}
                className="p-2 bg-[#1A1A1A] hover:bg-[#C5A059] text-white transition-colors ml-2 font-bold"
                title="Close (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Stage Image */}
          <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden bg-[#FAF9F6]">
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 z-30 p-3 bg-white border border-[#EAE7E2] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all shadow-md active:scale-90"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <div
              className={`relative transition-all duration-300 flex items-center justify-center h-full w-full ${
                isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={currentImage.url}
                alt={currentImage.title}
                className="max-h-[72vh] max-w-full object-contain shadow-lg border border-[#EAE7E2]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 z-30 p-3 bg-white border border-[#EAE7E2] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all shadow-md active:scale-90"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Bar Info */}
          <div className="px-6 py-4 bg-white border-t border-[#EAE7E2] flex flex-col sm:flex-row items-center justify-between gap-2 z-20">
            <div className="text-center sm:text-left">
              <h3 className="text-base sm:text-lg font-serif italic text-[#1A1A1A]">
                {currentImage.title}
              </h3>
              <p className="text-xs text-[#5C554D]">
                Batimatt Architectural & Interior Showcase • {categoryName}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="tel:+23409032223222"
                className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-semibold text-xs uppercase tracking-[0.15em] transition-colors"
              >
                Inquire About This Design
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
