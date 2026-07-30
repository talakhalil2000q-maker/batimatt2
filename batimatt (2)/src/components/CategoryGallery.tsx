import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Category, GalleryImage } from '../types';
import { Maximize2, ImageOff, Layers, ArrowUpRight, Sparkles } from 'lucide-react';

interface CategoryGalleryProps {
  categories: Category[];
  images: GalleryImage[];
  selectedCategoryId: string | null;
  onOpenLightbox: (images: GalleryImage[], index: number) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryGallery: React.FC<CategoryGalleryProps> = ({
  categories,
  images,
  selectedCategoryId,
  onOpenLightbox,
  onSelectCategory,
}) => {
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});

  const handleImageError = (imageId: string) => {
    setFailedImageIds((prev) => ({ ...prev, [imageId]: true }));
  };

  // Filter categories to display
  const displayCategories = selectedCategoryId && selectedCategoryId !== 'ALL'
    ? categories.filter((c) => c.id === selectedCategoryId)
    : categories;

  return (
    <div id="galleries-container" className="bg-[#FAF9F6] py-12 px-6 sm:px-8 lg:px-12 space-y-16 text-[#1A1A1A]">
      {displayCategories.map((category) => {
        const categoryImages = images
          .filter((img) => img.category_id === category.id)
          .sort((a, b) => a.order_index - b.order_index);

        return (
          <section
            key={category.id}
            id={`category-gallery-${category.id}`}
            className="max-w-7xl mx-auto space-y-6 scroll-mt-28"
          >
            {/* Category Header Title */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE7E2] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                  <h3 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A]">
                    {category.name}
                  </h3>
                </div>
                {category.description && (
                  <p className="text-xs sm:text-sm text-[#5C554D] max-w-2xl">
                    {category.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold px-3 py-1 border border-[#EAE7E2] bg-white text-[#5C554D]">
                  {categoryImages.length} {categoryImages.length === 1 ? 'Showcase Item' : 'Showcase Items'}
                </span>
                {selectedCategoryId && selectedCategoryId !== 'ALL' && (
                  <button
                    onClick={() => onSelectCategory('ALL')}
                    className="text-xs text-[#C5A059] hover:text-[#1A1A1A] font-bold uppercase tracking-wider underline"
                  >
                    View All Categories
                  </button>
                )}
              </div>
            </div>

            {/* Gallery Grid */}
            {categoryImages.length === 0 ? (
              <div className="bg-white border border-dashed border-[#EAE7E2] p-8 text-center space-y-3">
                <Layers className="w-8 h-8 text-[#8C8376] mx-auto" />
                <p className="text-sm font-serif italic text-[#1A1A1A]">
                  No images uploaded yet for "{category.name}"
                </p>
                <p className="text-xs text-[#5C554D]">
                  Log in to the Admin Panel to upload high-resolution showcase photos for this category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categoryImages.map((image, idx) => {
                  const hasFailed = failedImageIds[image.id];

                  return (
                    <motion.div
                      key={image.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      onClick={() => onOpenLightbox(categoryImages, idx)}
                      className="group relative bg-white border border-[#EAE7E2] hover:border-[#1A1A1A] overflow-hidden cursor-pointer shadow-sm transition-all duration-300 hover:-translate-y-1"
                    >
                      {/* Image Thumbnail Aspect Container */}
                      <div className="relative aspect-[4/3] bg-[#FAF9F6] overflow-hidden flex items-center justify-center">
                        {hasFailed ? (
                          <div className="flex flex-col items-center justify-center p-4 text-center text-[#8C8376] space-y-2">
                            <ImageOff className="w-8 h-8 text-[#8C8376]" />
                            <span className="text-xs">Image unavailable</span>
                          </div>
                        ) : (
                          <img
                            src={image.url}
                            alt={image.title}
                            loading="lazy"
                            onError={() => handleImageError(image.id)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                        )}

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                          <div className="space-y-1">
                            <h4 className="text-xs sm:text-sm font-serif italic text-white line-clamp-1">
                              {image.title}
                            </h4>
                            <span className="text-[9px] text-[#C5A059] font-bold tracking-[0.2em] uppercase block">
                              Click to expand
                            </span>
                          </div>
                          <div className="w-7 h-7 bg-white text-[#1A1A1A] flex items-center justify-center shrink-0 shadow-sm">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>

                      {/* Item Title Footer */}
                      <div className="p-3 bg-white flex items-center justify-between border-t border-[#EAE7E2]">
                        <span className="text-xs font-serif italic text-[#1A1A1A] line-clamp-1 group-hover:text-[#C5A059] transition-colors">
                          {image.title}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#8C8376] group-hover:text-[#1A1A1A] transition-colors shrink-0" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
};
