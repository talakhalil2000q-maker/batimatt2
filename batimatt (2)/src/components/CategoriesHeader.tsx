import React from 'react';
import { motion } from 'motion/react';
import { Category, GalleryImage } from '../types';
import { Layers, ArrowDownRight, Image as ImageIcon, Sparkles } from 'lucide-react';

interface CategoriesHeaderProps {
  categories: Category[];
  images: GalleryImage[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoriesHeader: React.FC<CategoriesHeaderProps> = ({
  categories,
  images,
  selectedCategoryId,
  onSelectCategory,
}) => {
  const getCategoryCount = (catId: string) => {
    return images.filter((img) => img.category_id === catId).length;
  };

  const handleCategoryClick = (catId: string) => {
    onSelectCategory(catId);
    // Smooth scroll directly to the gallery target element
    const galleryTarget = document.getElementById(`category-gallery-${catId}`) || document.getElementById('galleries-container');
    if (galleryTarget) {
      const navOffset = 90;
      const elementPosition = galleryTarget.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div id="categories-section" className="bg-[#FAF9F6] pt-16 pb-12 px-6 sm:px-8 lg:px-12 border-b border-[#EAE7E2] text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EAE7E2] pb-6">
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#C5A059]">
              Portfolio Showcase
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#1A1A1A]">
              Product Categories
            </h2>
            <p className="text-sm text-[#5C554D] max-w-xl">
              Click any category below to immediately view its full showcase gallery and architectural images.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleCategoryClick('ALL')}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all flex items-center gap-2 ${
                selectedCategoryId === null || selectedCategoryId === 'ALL'
                  ? 'bg-[#1A1A1A] text-white'
                  : 'bg-white border border-[#EAE7E2] text-[#5C554D] hover:text-[#1A1A1A] hover:border-[#1A1A1A]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Show All ({images.length} Photos)
            </button>
          </div>
        </div>

        {/* ALL CATEGORIES GRID - Editorial Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => {
            const count = getCategoryCount(cat.id);
            const isSelected = selectedCategoryId === cat.id;

            return (
              <motion.button
                key={cat.id}
                id={`cat-button-${cat.id}`}
                onClick={() => handleCategoryClick(cat.id)}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className={`group text-left p-4 border transition-all duration-300 flex flex-col justify-between active:scale-95 ${
                  isSelected
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md'
                    : 'bg-white hover:bg-[#F9F8F6] text-[#1A1A1A] border-[#EAE7E2] hover:border-[#1A1A1A]'
                }`}
              >
                {/* Index badge */}
                <div className="flex items-center justify-between w-full mb-3">
                  <span
                    className={`text-[10px] font-mono font-semibold ${
                      isSelected ? 'text-[#C5A059]' : 'text-[#8C8376]'
                    }`}
                  >
                    0{idx + 1}
                  </span>

                  <span
                    className={`text-[10px] font-medium tracking-wider uppercase flex items-center gap-1 px-2 py-0.5 border ${
                      isSelected
                        ? 'border-[#C5A059]/40 text-[#C5A059]'
                        : 'border-[#EAE7E2] text-[#8C8376] bg-[#FAF9F6]'
                    }`}
                  >
                    <ImageIcon className="w-3 h-3" />
                    {count}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3
                    className={`text-xs sm:text-sm font-serif italic ${
                      isSelected ? 'text-white' : 'text-[#1A1A1A] group-hover:text-[#C5A059]'
                    }`}
                  >
                    {cat.name}
                  </h3>
                </div>

                {/* Arrow indicator */}
                <div className="mt-3 flex items-center justify-end">
                  <ArrowDownRight
                    className={`w-4 h-4 transition-transform ${
                      isSelected
                        ? 'text-[#C5A059] rotate-45'
                        : 'text-[#8C8376] group-hover:text-[#1A1A1A] group-hover:translate-x-0.5 group-hover:translate-y-0.5'
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
