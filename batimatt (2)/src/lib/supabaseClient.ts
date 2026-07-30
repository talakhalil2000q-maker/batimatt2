import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Category, GalleryImage, SupabaseConfig } from '../types';
import { DEFAULT_CATEGORIES, DEFAULT_IMAGES } from '../data/initialData';

const STORAGE_KEYS = {
  SUPABASE_CONFIG: 'batimatt_supabase_config',
  CATEGORIES: 'batimatt_local_categories_v2',
  IMAGES: 'batimatt_local_images_v2',
};

// Get stored configuration
export const getStoredSupabaseConfig = (): SupabaseConfig => {
  const envUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SUPABASE_CONFIG);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.url && parsed.anonKey) {
        return { url: parsed.url, anonKey: parsed.anonKey, isConnected: true };
      }
    }
  } catch (err) {
    console.warn('Could not read stored Supabase config:', err);
  }

  if (envUrl && envKey) {
    return { url: envUrl, anonKey: envKey, isConnected: true };
  }

  return { url: '', anonKey: '', isConnected: false };
};

export const saveSupabaseConfig = (url: string, anonKey: string): boolean => {
  try {
    const cleanUrl = url.trim();
    const cleanKey = anonKey.trim();
    if (cleanUrl && cleanKey) {
      localStorage.setItem(
        STORAGE_KEYS.SUPABASE_CONFIG,
        JSON.stringify({ url: cleanUrl, anonKey: cleanKey })
      );
      resetSupabaseClient();
      return true;
    } else {
      localStorage.removeItem(STORAGE_KEYS.SUPABASE_CONFIG);
      resetSupabaseClient();
      return false;
    }
  } catch (err) {
    console.error('Error saving Supabase config:', err);
    return false;
  }
};

let supabaseInstance: SupabaseClient | null = null;

export const resetSupabaseClient = () => {
  supabaseInstance = null;
};

export const getSupabaseClient = (): SupabaseClient | null => {
  if (supabaseInstance) return supabaseInstance;

  const config = getStoredSupabaseConfig();
  if (config.url && config.anonKey) {
    try {
      supabaseInstance = createClient(config.url, config.anonKey, {
        auth: { persistSession: true },
      });
      return supabaseInstance;
    } catch (err) {
      console.error('Failed to initialize Supabase client:', err);
      return null;
    }
  }
  return null;
};

// Local storage fallback helpers
export const getLocalCategories = (): Category[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.sort((a, b) => a.order_index - b.order_index);
      }
    }
  } catch (e) {
    console.warn('Fallback to DEFAULT_CATEGORIES:', e);
  }
  return [...DEFAULT_CATEGORIES];
};

export const saveLocalCategories = (categories: Category[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  } catch (e) {
    console.error('Failed to save local categories:', e);
  }
};

export const getLocalImages = (): GalleryImage[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.IMAGES);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.sort((a, b) => a.order_index - b.order_index);
      }
    }
  } catch (e) {
    console.warn('Fallback to DEFAULT_IMAGES:', e);
  }
  return [...DEFAULT_IMAGES];
};

export const saveLocalImages = (images: GalleryImage[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.IMAGES, JSON.stringify(images));
  } catch (e) {
    console.error('Failed to save local images:', e);
  }
};

// --- DATA ACCESS LAYER ---

// Fetch Categories (with automatic fallback to local storage)
export const fetchCategories = async (): Promise<{ categories: Category[]; isFromSupabase: boolean; error?: string }> => {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('order_index', { ascending: true });

      if (!error && data) {
        if (data.length === 0) {
          const hasInitialized = localStorage.getItem('batimatt_has_initialized');
          if (!hasInitialized) {
            console.log('Supabase categories table empty on initial run, seeding defaults...');
            await seedSupabaseDefaults();
            localStorage.setItem('batimatt_has_initialized', 'true');
            return { categories: getLocalCategories(), isFromSupabase: true };
          }
          saveLocalCategories([]);
          return { categories: [], isFromSupabase: true };
        }
        localStorage.setItem('batimatt_has_initialized', 'true');
        saveLocalCategories(data);
        return { categories: data, isFromSupabase: true };
      } else {
        console.warn('Supabase fetchCategories error, falling back to local cache:', error?.message);
      }
    } catch (err: any) {
      console.warn('Supabase fetchCategories failed:', err?.message || err);
    }
  }

  return { categories: getLocalCategories(), isFromSupabase: false };
};

// Fetch Images (with automatic fallback to local storage)
export const fetchImages = async (): Promise<{ images: GalleryImage[]; isFromSupabase: boolean; error?: string }> => {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('images')
        .select('*')
        .order('order_index', { ascending: true });

      if (!error && data) {
        if (data.length === 0) {
          const hasInitialized = localStorage.getItem('batimatt_has_initialized');
          if (!hasInitialized) {
            console.log('Supabase images table empty on initial run, seeding defaults...');
            await seedSupabaseDefaults();
            localStorage.setItem('batimatt_has_initialized', 'true');
            return { images: getLocalImages(), isFromSupabase: true };
          }
          saveLocalImages([]);
          return { images: [], isFromSupabase: true };
        }
        localStorage.setItem('batimatt_has_initialized', 'true');
        saveLocalImages(data);
        return { images: data, isFromSupabase: true };
      } else {
        console.warn('Supabase fetchImages error, falling back to local cache:', error?.message);
      }
    } catch (err: any) {
      console.warn('Supabase fetchImages failed:', err?.message || err);
    }
  }

  return { images: getLocalImages(), isFromSupabase: false };
};

// Seed Supabase with default categories and images
export const seedSupabaseDefaults = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  try {
    const { data: catData } = await supabase.from('categories').select('id');
    if (!catData || catData.length === 0) {
      await supabase.from('categories').insert(DEFAULT_CATEGORIES);
    }

    const { data: imgData } = await supabase.from('images').select('id');
    if (!imgData || imgData.length === 0) {
      await supabase.from('images').insert(DEFAULT_IMAGES);
    }
  } catch (e) {
    console.error('Error seeding Supabase:', e);
  }
};

// Category CRUD
export const createCategoryInDb = async (newCat: Omit<Category, 'id'>): Promise<{ category: Category; isSupabase: boolean }> => {
  const category: Category = {
    ...newCat,
    id: `cat-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
  };

  const supabase = getSupabaseClient();
  let isSupabase = false;

  if (supabase) {
    try {
      const { data, error } = await supabase.from('categories').insert([category]).select();
      if (!error && data && data.length > 0) {
        category.id = data[0].id;
        isSupabase = true;
      }
    } catch (e) {
      console.error('Supabase create category failed:', e);
    }
  }

  // Update local storage
  const current = getLocalCategories();
  const updated = [...current, category].sort((a, b) => a.order_index - b.order_index);
  saveLocalCategories(updated);

  return { category, isSupabase };
};

export const updateCategoryInDb = async (cat: Category): Promise<boolean> => {
  const supabase = getSupabaseClient();
  let success = false;

  if (supabase) {
    try {
      const { error } = await supabase.from('categories').update({
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        order_index: cat.order_index,
      }).eq('id', cat.id);
      if (!error) success = true;
    } catch (e) {
      console.error('Supabase update category failed:', e);
    }
  }

  const current = getLocalCategories();
  const updated = current.map((item) => (item.id === cat.id ? { ...item, ...cat } : item));
  saveLocalCategories(updated);

  return success;
};

export const deleteCategoryFromDb = async (categoryId: string): Promise<boolean> => {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      // First delete associated images
      await supabase.from('images').delete().eq('category_id', categoryId);
      await supabase.from('categories').delete().eq('id', categoryId);
    } catch (e) {
      console.error('Supabase delete category failed:', e);
    }
  }

  // Update local categories
  const currentCats = getLocalCategories().filter((c) => c.id !== categoryId);
  saveLocalCategories(currentCats);

  // Delete associated local images
  const currentImgs = getLocalImages().filter((i) => i.category_id !== categoryId);
  saveLocalImages(currentImgs);

  return true;
};

export const reorderCategoriesInDb = async (categories: Category[]): Promise<boolean> => {
  const reordered = categories.map((cat, index) => ({
    ...cat,
    order_index: index,
  }));

  saveLocalCategories(reordered);

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      for (const cat of reordered) {
        await supabase.from('categories').update({ order_index: cat.order_index }).eq('id', cat.id);
      }
    } catch (e) {
      console.error('Supabase reorder categories error:', e);
    }
  }

  return true;
};

// Image CRUD
export const createImageInDb = async (
  imgData: Omit<GalleryImage, 'id'>,
  file?: File
): Promise<{ image: GalleryImage; isSupabase: boolean }> => {
  let publicUrl = imgData.url;
  let storagePath = imgData.storage_path;
  const supabase = getSupabaseClient();
  let isSupabase = false;

  if (supabase && file) {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
      const filePath = `gallery/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('batimatt-gallery')
        .upload(filePath, file, { cacheControl: '3600', upsert: true });

      if (!uploadError) {
        const { data: publicUrlData } = supabase.storage
          .from('batimatt-gallery')
          .getPublicUrl(filePath);

        if (publicUrlData?.publicUrl) {
          publicUrl = publicUrlData.publicUrl;
          storagePath = filePath;
        }
      } else {
        console.warn('Storage upload error (using base64 / blob fallback):', uploadError.message);
      }
    } catch (e) {
      console.error('File upload error:', e);
    }
  }

  // Fallback to base64 data URL if file present and no storage upload URL
  if (file && (!publicUrl || publicUrl === '')) {
    publicUrl = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    });
  }

  const galleryImage: GalleryImage = {
    id: `img-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    category_id: imgData.category_id,
    title: imgData.title || file?.name || 'Batimatt Showcase',
    url: publicUrl,
    storage_path: storagePath,
    order_index: imgData.order_index || 0,
    file_size: file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : undefined,
  };

  if (supabase) {
    try {
      const { data, error } = await supabase.from('images').insert([galleryImage]).select();
      if (!error && data && data.length > 0) {
        galleryImage.id = data[0].id;
        isSupabase = true;
      }
    } catch (e) {
      console.error('Supabase create image error:', e);
    }
  }

  const current = getLocalImages();
  const updated = [...current, galleryImage].sort((a, b) => a.order_index - b.order_index);
  saveLocalImages(updated);

  return { image: galleryImage, isSupabase };
};

export const updateImageInDb = async (img: GalleryImage): Promise<boolean> => {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await supabase.from('images').update({
        title: img.title,
        category_id: img.category_id,
        order_index: img.order_index,
        url: img.url,
      }).eq('id', img.id);
    } catch (e) {
      console.error('Supabase update image error:', e);
    }
  }

  const current = getLocalImages();
  const updated = current.map((i) => (i.id === img.id ? { ...i, ...img } : i));
  saveLocalImages(updated);

  return true;
};

export const deleteImageFromDb = async (
  img: GalleryImage
): Promise<{ success: boolean; error?: string }> => {
  console.log('[deleteImageFromDb] Starting image deletion for:', img);
  const supabase = getSupabaseClient();
  let dbErrorOccurred = false;
  let dbErrorMessage = '';

  if (supabase) {
    try {
      // 1. Determine storage path to delete from Supabase storage bucket
      let pathToDelete = img.storage_path;
      if (!pathToDelete && img.url) {
        // Try parsing storage path from URL if it contains 'batimatt-gallery/'
        const match = img.url.match(/batimatt-gallery\/(.+)$/);
        if (match && match[1]) {
          pathToDelete = decodeURIComponent(match[1].split('?')[0]);
        }
      }

      if (pathToDelete) {
        console.log('[deleteImageFromDb] Removing file from Supabase Storage bucket "batimatt-gallery":', pathToDelete);
        const { error: storageErr } = await supabase.storage
          .from('batimatt-gallery')
          .remove([pathToDelete]);

        if (storageErr) {
          console.error('[deleteImageFromDb] Supabase Storage file deletion error:', storageErr);
        } else {
          console.log('[deleteImageFromDb] File successfully removed from Supabase Storage:', pathToDelete);
        }
      }

      // 2. Delete row from 'images' table in Supabase
      console.log('[deleteImageFromDb] Deleting image record from database table "images" for ID:', img.id);
      const { error: dbErr } = await supabase
        .from('images')
        .delete()
        .eq('id', img.id);

      if (dbErr) {
        console.error('[deleteImageFromDb] Supabase DB delete error:', dbErr);
        dbErrorOccurred = true;
        dbErrorMessage = dbErr.message || 'Database error while deleting image record.';
      } else {
        console.log('[deleteImageFromDb] Image record successfully deleted from Supabase DB');
      }
    } catch (e: any) {
      console.error('[deleteImageFromDb] Exception during Supabase deletion:', e);
      dbErrorOccurred = true;
      dbErrorMessage = e?.message || 'Unexpected deletion error.';
    }
  }

  // 3. Always clear from local storage cache immediately
  try {
    const current = getLocalImages().filter((i) => i.id !== img.id);
    saveLocalImages(current);
    console.log('[deleteImageFromDb] Local storage cache updated. Remaining images count:', current.length);
  } catch (localErr) {
    console.error('[deleteImageFromDb] Failed to update local cache:', localErr);
  }

  if (dbErrorOccurred) {
    return { success: false, error: dbErrorMessage };
  }

  return { success: true };
};

export const reorderImagesInDb = async (images: GalleryImage[]): Promise<boolean> => {
  const reordered = images.map((img, idx) => ({ ...img, order_index: idx }));
  saveLocalImages(reordered);

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      for (const img of reordered) {
        await supabase.from('images').update({ order_index: img.order_index }).eq('id', img.id);
      }
    } catch (e) {
      console.error('Supabase reorder images error:', e);
    }
  }

  return true;
};

// SQL Schema Generator for Supabase SQL Editor
export const SUPABASE_SQL_SETUP_SCRIPT = `-- BATIMATT SUPABASE DATABASE SETUP SCRIPT
-- Paste this script into your Supabase SQL Editor to setup tables and storage policies.

-- 1. Create categories table
CREATE TABLE IF NOT EXISTS public.categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create images table
CREATE TABLE IF NOT EXISTS public.images (
    id TEXT PRIMARY KEY,
    category_id TEXT NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    storage_path TEXT,
    order_index INTEGER DEFAULT 0,
    file_size TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enable RLS and public access policies
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.images ENABLE ROW LEVEL SECURITY;

-- Allow public read access to categories
CREATE POLICY "Allow public select on categories" ON public.categories
    FOR SELECT USING (true);

-- Allow public insert/update/delete on categories for admin control
CREATE POLICY "Allow all actions on categories" ON public.categories
    FOR ALL USING (true) WITH CHECK (true);

-- Allow public read access to images
CREATE POLICY "Allow public select on images" ON public.images
    FOR SELECT USING (true);

-- Allow public insert/update/delete on images
CREATE POLICY "Allow all actions on images" ON public.images
    FOR ALL USING (true) WITH CHECK (true);

-- 4. Create storage bucket for gallery images
INSERT INTO storage.buckets (id, name, public)
VALUES ('batimatt-gallery', 'batimatt-gallery', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Public Read Access" ON storage.objects
    FOR SELECT USING (bucket_id = 'batimatt-gallery');

CREATE POLICY "Public Upload Access" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'batimatt-gallery');

CREATE POLICY "Public Delete Access" ON storage.objects
    FOR DELETE USING (bucket_id = 'batimatt-gallery');
`;
