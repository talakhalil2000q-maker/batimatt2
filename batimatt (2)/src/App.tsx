import React, { useState, useEffect, useCallback } from 'react';
import { Category, GalleryImage } from './types';
import {
  fetchCategories,
  fetchImages,
  getStoredSupabaseConfig,
} from './lib/supabaseClient';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CategoriesHeader } from './components/CategoriesHeader';
import { CategoryGallery } from './components/CategoryGallery';
import { LightboxModal } from './components/LightboxModal';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';

export default function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  // Lightbox state
  const [lightboxImages, setLightboxImages] = useState<GalleryImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  // Admin Modal state
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Supabase Connection Status
  const [isConnectedToSupabase, setIsConnectedToSupabase] = useState<boolean>(false);

  // Load data function
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const config = getStoredSupabaseConfig();
      setIsConnectedToSupabase(config.isConnected);

      const [catResult, imgResult] = await Promise.all([
        fetchCategories(),
        fetchImages(),
      ]);

      setCategories(catResult.categories);
      setImages(imgResult.images);

      if (catResult.isFromSupabase || imgResult.isFromSupabase) {
        setIsConnectedToSupabase(true);
      }
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleOpenLightbox = (galleryImages: GalleryImage[], index: number) => {
    setLightboxImages(galleryImages);
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setIsLightboxOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-[#C5A059] selection:text-white">
      {/* Sticky Top Navbar */}
      <Navbar
        onOpenAdmin={() => setIsAdminOpen(true)}
        isConnectedToSupabase={isConnectedToSupabase}
      />

      {/* Main Content Sections */}
      <main className="space-y-0">
        {/* SECTION 1: Introduction, Company Info, Services, Why Choose Us */}
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />

        {/* SECTION 2: Categories Header (ALL categories visible immediately at top) & Galleries */}
        <CategoriesHeader
          categories={categories}
          images={images}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={(id) => setSelectedCategoryId(id)}
        />

        <CategoryGallery
          categories={categories}
          images={images}
          selectedCategoryId={selectedCategoryId}
          onOpenLightbox={handleOpenLightbox}
          onSelectCategory={(id) => setSelectedCategoryId(id)}
        />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <LightboxModal
          images={lightboxImages}
          categories={categories}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        />
      )}

      {/* Admin Panel Modal */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        categories={categories}
        images={images}
        onRefreshData={loadData}
      />
    </div>
  );
}
