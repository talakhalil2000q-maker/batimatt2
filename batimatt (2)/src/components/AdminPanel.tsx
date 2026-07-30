import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Category, GalleryImage, SupabaseConfig } from '../types';
import { BatimattText } from './BatimattLogo';
import {
  getStoredSupabaseConfig,
  saveSupabaseConfig,
  createCategoryInDb,
  updateCategoryInDb,
  deleteCategoryFromDb,
  reorderCategoriesInDb,
  createImageInDb,
  updateImageInDb,
  deleteImageFromDb,
  reorderImagesInDb,
  SUPABASE_SQL_SETUP_SCRIPT,
  seedSupabaseDefaults,
} from '../lib/supabaseClient';
import {
  X,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Edit2,
  Upload,
  ArrowUp,
  ArrowDown,
  Database,
  CheckCircle2,
  AlertTriangle,
  FolderPlus,
  Image as ImageIcon,
  Copy,
  RefreshCw,
  Move,
  Check,
  Eye,
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  images: GalleryImage[];
  onRefreshData: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  categories,
  images,
  onRefreshData,
}) => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Tab: 'CATEGORIES' | 'IMAGES' | 'SUPABASE'
  const [activeTab, setActiveTab] = useState<'CATEGORIES' | 'IMAGES' | 'SUPABASE'>('IMAGES');

  // Notification message
  const [toastMsg, setToastMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Category Form State
  const [isEditingCategory, setIsEditingCategory] = useState<Category | null>(null);
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  // Image Upload Form State
  const [uploadCategoryId, setUploadCategoryId] = useState<string>('');
  const [uploadTitle, setUploadTitle] = useState<string>('');
  const [uploadUrl, setUploadUrl] = useState<string>('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Filter images state in admin
  const [selectedCatFilter, setSelectedCatFilter] = useState<string>('ALL');

  // Edit Image Modal State
  const [editingImage, setEditingImage] = useState<GalleryImage | null>(null);
  const [editImgTitle, setEditImgTitle] = useState('');
  const [editImgCatId, setEditImgCatId] = useState('');
  const [editImgUrl, setEditImgUrl] = useState('');
  const [editImgFile, setEditImgFile] = useState<File | null>(null);
  const [editImgPreview, setEditImgPreview] = useState<string | null>(null);

  // Supabase Config Form
  const [sbUrl, setSbUrl] = useState('');
  const [sbKey, setSbKey] = useState('');
  const [copiedSql, setCopiedSql] = useState(false);

  useEffect(() => {
    const config = getStoredSupabaseConfig();
    setSbUrl(config.url);
    setSbKey(config.anonKey);
  }, []);

  useEffect(() => {
    if (categories.length > 0 && !uploadCategoryId) {
      setUploadCategoryId(categories[0].id);
    }
  }, [categories]);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMsg({ text, type });
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === 'admin123') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid administrator passcode.');
    }
  };

  // --- CATEGORY ACTIONS ---
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const slug = newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (isEditingCategory) {
      const updated: Category = {
        ...isEditingCategory,
        name: newCatName.trim(),
        slug,
        description: newCatDesc.trim(),
      };
      await updateCategoryInDb(updated);
      showToast('Category updated successfully!');
    } else {
      await createCategoryInDb({
        name: newCatName.trim(),
        slug,
        description: newCatDesc.trim(),
        order_index: categories.length,
      });
      showToast('New category created successfully!');
    }

    setNewCatName('');
    setNewCatDesc('');
    setIsEditingCategory(null);
    onRefreshData();
  };

  const handleDeleteCategory = async (cat: Category) => {
    const attachedCount = images.filter((img) => img.category_id === cat.id).length;
    if (
      window.confirm(
        `Are you sure you want to delete category "${cat.name}"? It has ${attachedCount} attached images.`
      )
    ) {
      await deleteCategoryFromDb(cat.id);
      showToast(`Deleted category "${cat.name}" and attached images.`);
      onRefreshData();
    }
  };

  const handleMoveCategoryOrder = async (index: number, direction: 'UP' | 'DOWN') => {
    const targetIdx = direction === 'UP' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= categories.length) return;

    const newCats = [...categories];
    const temp = newCats[index];
    newCats[index] = newCats[targetIdx];
    newCats[targetIdx] = temp;

    await reorderCategoriesInDb(newCats);
    onRefreshData();
  };

  // --- IMAGE UPLOAD / EDIT ACTIONS ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 15 * 1024 * 1024) {
        showToast('File size exceeds 15MB limit.', 'error');
        return;
      }
      setUploadFile(file);
      if (!uploadTitle) {
        setUploadTitle(file.name.replace(/\.[^/.]+$/, ''));
      }

      const reader = new FileReader();
      reader.onloadend = () => setUploadPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleEditFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 15 * 1024 * 1024) {
        showToast('File size exceeds 15MB limit.', 'error');
        return;
      }
      setEditImgFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setEditImgPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadCategoryId) {
      showToast('Please select a target category.', 'error');
      return;
    }

    const finalUrl = uploadPreview || uploadUrl.trim();
    if (!uploadFile && !finalUrl) {
      showToast('Please select an image file or enter an image web URL.', 'error');
      return;
    }

    setIsUploading(true);
    try {
      const res = await createImageInDb(
        {
          category_id: uploadCategoryId,
          title: uploadTitle || 'Batimatt Product Showcase',
          url: finalUrl,
          order_index: images.filter((i) => i.category_id === uploadCategoryId).length,
        },
        uploadFile || undefined
      );

      showToast(
        res.isSupabase
          ? 'Image uploaded & synchronized to Supabase Storage!'
          : 'Image added to showcase gallery!'
      );
      setUploadFile(null);
      setUploadPreview(null);
      setUploadUrl('');
      setUploadTitle('');
      onRefreshData();
    } catch (err: any) {
      showToast('Upload failed: ' + (err?.message || 'Error'), 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteImage = async (img: GalleryImage) => {
    console.log('[AdminPanel] Delete button triggered for image:', img);
    if (!window.confirm(`Are you sure you want to delete "${img.title}"?`)) {
      return;
    }

    try {
      const res = await deleteImageFromDb(img);
      if (res.success) {
        showToast(`Image "${img.title}" deleted successfully.`);
        console.log('[AdminPanel] Successfully deleted image:', img.id);
        await onRefreshData();
      } else {
        console.error('[AdminPanel] Failed to delete image:', res.error);
        showToast(`Failed to delete image: ${res.error || 'Database error'}`, 'error');
      }
    } catch (err: any) {
      console.error('[AdminPanel] Exception deleting image:', err);
      showToast(`Error deleting image: ${err?.message || 'Unknown error'}`, 'error');
    }
  };

  const handleStartEditImage = (img: GalleryImage) => {
    setEditingImage(img);
    setEditImgTitle(img.title);
    setEditImgCatId(img.category_id);
    setEditImgUrl(img.url);
    setEditImgFile(null);
    setEditImgPreview(null);
  };

  const handleSaveEditImage = async () => {
    if (!editingImage) return;

    let finalUrl = editImgUrl.trim();
    if (editImgPreview) {
      finalUrl = editImgPreview;
    }

    const updated: GalleryImage = {
      ...editingImage,
      title: editImgTitle.trim() || editingImage.title,
      category_id: editImgCatId,
      url: finalUrl || editingImage.url,
    };

    await updateImageInDb(updated);
    showToast('Image details updated and saved!');
    setEditingImage(null);
    setEditImgFile(null);
    setEditImgPreview(null);
    onRefreshData();
  };

  const handleMoveImageOrder = async (
    catImages: GalleryImage[],
    index: number,
    direction: 'UP' | 'DOWN'
  ) => {
    const targetIdx = direction === 'UP' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= catImages.length) return;

    const reorderedCatImgs = [...catImages];
    const temp = reorderedCatImgs[index];
    reorderedCatImgs[index] = reorderedCatImgs[targetIdx];
    reorderedCatImgs[targetIdx] = temp;

    await reorderImagesInDb(reorderedCatImgs);
    onRefreshData();
  };

  // --- SUPABASE ACTIONS ---
  const handleSaveSupabaseConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const success = saveSupabaseConfig(sbUrl, sbKey);
    if (success) {
      showToast('Supabase configuration saved & client re-initialized!');
    } else {
      showToast('Supabase configuration reset to local storage mode.', 'error');
    }
    onRefreshData();
  };

  const handleCopySqlScript = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SUPABASE_SQL_SETUP_SCRIPT);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 3000);
      showToast('SQL setup script copied to clipboard!');
    }
  };

  const handleSeedSupabase = async () => {
    await seedSupabaseDefaults();
    showToast('Database default categories and images seeded!');
    onRefreshData();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto text-[#1A1A1A]">
      <div className="relative w-full max-w-5xl bg-[#FAF9F6] border border-[#EAE7E2] shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#EAE7E2]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border border-[#1A1A1A] bg-[#1A1A1A] text-white flex items-center justify-center font-bold">
              <Lock className="w-5 h-5 text-[#C5A059]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1A1A1A] tracking-tight uppercase">
                <BatimattText /> Admin Control Center
              </h2>
              <p className="text-xs text-[#5C554D]">
                Manage showcase categories, upload gallery photos, & sync Supabase DB
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 border border-[#EAE7E2] bg-[#FAF9F6] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toast Alert */}
        {toastMsg && (
          <div
            className={`px-6 py-2 text-xs font-semibold flex items-center justify-between ${
              toastMsg.type === 'error'
                ? 'bg-rose-950 text-rose-300 border-b border-rose-800'
                : 'bg-emerald-950 text-emerald-300 border-b border-emerald-800'
            }`}
          >
            <span>{toastMsg.text}</span>
            <button onClick={() => setToastMsg(null)}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* AUTH SCREEN */}
        {!isAuthenticated ? (
          <div className="p-8 sm:p-12 text-center max-w-md mx-auto space-y-6">
            <div className="w-16 h-16 border border-[#1A1A1A] bg-[#1A1A1A] text-white flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-[#C5A059]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#1A1A1A] uppercase tracking-wide">
                Administrator Verification
              </h3>
              <p className="text-xs text-[#5C554D]">
                Enter your administrator passcode to access category and gallery management.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Enter Passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none text-center tracking-widest font-mono"
                  autoFocus
                />
                {authError && (
                  <p className="text-xs text-rose-600 mt-2 font-medium">{authError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-semibold text-xs uppercase tracking-[0.2em] transition-all"
              >
                Authenticate & Unlock
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED DASHBOARD */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Nav Tabs */}
            <div className="flex items-center gap-2 px-6 py-3 bg-[#FAF9F6] border-b border-[#EAE7E2] text-xs font-semibold overflow-x-auto">
              <button
                onClick={() => setActiveTab('IMAGES')}
                className={`px-4 py-2.5 flex items-center gap-2 transition-all font-bold uppercase tracking-wider text-xs ${
                  activeTab === 'IMAGES'
                    ? 'bg-[#1A1A1A] text-white shadow-sm'
                    : 'bg-white border border-[#EAE7E2] text-[#5C554D] hover:text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                <ImageIcon className="w-4 h-4 text-[#C5A059]" />
                Upload & Gallery ({images.length})
              </button>

              <button
                onClick={() => setActiveTab('CATEGORIES')}
                className={`px-4 py-2.5 flex items-center gap-2 transition-all font-bold uppercase tracking-wider text-xs ${
                  activeTab === 'CATEGORIES'
                    ? 'bg-[#1A1A1A] text-white shadow-sm'
                    : 'bg-white border border-[#EAE7E2] text-[#5C554D] hover:text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                <FolderPlus className="w-4 h-4 text-[#C5A059]" />
                Categories ({categories.length})
              </button>

              <button
                onClick={() => setActiveTab('SUPABASE')}
                className={`px-4 py-2.5 flex items-center gap-2 transition-all font-bold uppercase tracking-wider text-xs ${
                  activeTab === 'SUPABASE'
                    ? 'bg-[#1A1A1A] text-white shadow-sm'
                    : 'bg-white border border-[#EAE7E2] text-[#5C554D] hover:text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                <Database className="w-4 h-4 text-[#C5A059]" />
                Supabase Sync & DB Setup
              </button>
            </div>

            {/* TAB CONTENT */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FAF9F6]">
              {/* TAB 1: IMAGES MANAGEMENT */}
              {activeTab === 'IMAGES' && (
                <div className="space-y-8">
                  {/* Upload Box */}
                  <div className="bg-white border border-[#EAE7E2] p-6 space-y-4 shadow-sm">
                    <h3 className="text-base font-bold text-[#1A1A1A] flex items-center gap-2 uppercase tracking-wide">
                      <Upload className="w-5 h-5 text-[#C5A059]" />
                      Add New Showcase Image
                    </h3>

                    <form onSubmit={handleUploadSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                            Target Category
                          </label>
                          <select
                            value={uploadCategoryId}
                            onChange={(e) => setUploadCategoryId(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none font-medium"
                          >
                            {categories.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                            Image Title / Description
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Modern Gypsum Board False Ceiling"
                            value={uploadTitle}
                            onChange={(e) => setUploadTitle(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none"
                          />
                        </div>
                      </div>

                      {/* Image Input Options: Web URL OR File Upload */}
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                            Option A: Image Web URL
                          </label>
                          <input
                            type="url"
                            placeholder="https://images.unsplash.com/photo-..."
                            value={uploadUrl}
                            onChange={(e) => {
                              setUploadUrl(e.target.value);
                              if (e.target.value) setUploadPreview(e.target.value);
                            }}
                            className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-xs font-mono outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                            Option B: Upload Image File
                          </label>
                          <div className="border-2 border-dashed border-[#EAE7E2] hover:border-[#1A1A1A] p-6 text-center space-y-3 bg-[#FAF9F6] transition-colors">
                            {uploadPreview ? (
                              <div className="space-y-3">
                                <img
                                  src={uploadPreview}
                                  alt="Upload preview"
                                  className="max-h-48 mx-auto rounded object-contain border border-[#EAE7E2]"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    setUploadFile(null);
                                    setUploadPreview(null);
                                    setUploadUrl('');
                                  }}
                                  className="text-xs text-rose-600 hover:underline font-semibold"
                                >
                                  Remove & Select Different Image
                                </button>
                              </div>
                            ) : (
                              <>
                                <Upload className="w-8 h-8 text-[#C5A059] mx-auto" />
                                <div className="text-xs text-[#5C554D]">
                                  <label className="text-[#1A1A1A] hover:underline font-bold cursor-pointer">
                                    Click to browse file
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={handleFileChange}
                                      className="hidden"
                                    />
                                  </label>{' '}
                                  or drag & drop your high-resolution photo here (Max 15MB)
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isUploading}
                        className="w-full py-3 bg-[#1A1A1A] hover:bg-[#C5A059] disabled:bg-neutral-300 text-white font-bold text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2"
                      >
                        {isUploading ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" />
                            <span>Processing & Saving Image...</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 text-[#C5A059]" />
                            <span>Save Image to Gallery (Live on Site)</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                  {/* Images List grouped by category with Category Filter */}
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE7E2] pb-3">
                      <div>
                        <h3 className="text-base font-bold text-[#1A1A1A] uppercase tracking-wide">
                          Current Gallery Images ({images.length})
                        </h3>
                        <p className="text-xs text-[#5C554D]">
                          Changes made here immediately update the website gallery.
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#5C554D]">Filter:</span>
                        <select
                          value={selectedCatFilter}
                          onChange={(e) => setSelectedCatFilter(e.target.value)}
                          className="px-3 py-1.5 bg-white border border-[#EAE7E2] text-xs font-semibold text-[#1A1A1A] outline-none"
                        >
                          <option value="ALL">All Categories ({images.length})</option>
                          {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name} ({images.filter((i) => i.category_id === c.id).length})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {categories.map((cat) => {
                      if (selectedCatFilter !== 'ALL' && selectedCatFilter !== cat.id) return null;

                      const catImgs = images.filter((i) => i.category_id === cat.id);
                      if (catImgs.length === 0 && selectedCatFilter === 'ALL') return null;

                      return (
                        <div key={cat.id} className="bg-white border border-[#EAE7E2] p-5 space-y-4 shadow-sm">
                          <div className="flex items-center justify-between border-b border-[#EAE7E2] pb-2">
                            <span className="text-sm font-bold text-[#1A1A1A] uppercase tracking-wide flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                              {cat.name} ({catImgs.length} photos)
                            </span>
                          </div>

                          {catImgs.length === 0 ? (
                            <p className="text-xs italic text-[#5C554D]">No images in this category yet.</p>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                              {catImgs.map((img, idx) => (
                                <div
                                  key={img.id}
                                  className="bg-[#FAF9F6] border border-[#EAE7E2] p-3 flex gap-3 items-center group hover:border-[#1A1A1A] transition-all"
                                >
                                  <img
                                    src={img.url}
                                    alt={img.title}
                                    className="w-16 h-16 object-cover bg-white border border-[#EAE7E2] shrink-0"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div className="flex-1 min-w-0 space-y-1.5">
                                    <p className="text-xs font-bold text-[#1A1A1A] truncate">{img.title}</p>
                                    <div className="flex items-center gap-1.5 text-[10px]">
                                      <button
                                        onClick={() => handleMoveImageOrder(catImgs, idx, 'UP')}
                                        disabled={idx === 0}
                                        className="p-1 border border-[#EAE7E2] bg-white hover:bg-[#1A1A1A] hover:text-white disabled:opacity-30 transition-colors"
                                        title="Move Up"
                                      >
                                        <ArrowUp className="w-3 h-3" />
                                      </button>
                                      <button
                                        onClick={() => handleMoveImageOrder(catImgs, idx, 'DOWN')}
                                        disabled={idx === catImgs.length - 1}
                                        className="p-1 border border-[#EAE7E2] bg-white hover:bg-[#1A1A1A] hover:text-white disabled:opacity-30 transition-colors"
                                        title="Move Down"
                                      >
                                        <ArrowDown className="w-3 h-3" />
                                      </button>
                                      <button
                                        onClick={() => handleStartEditImage(img)}
                                        className="px-2 py-1 bg-[#1A1A1A] text-white hover:bg-[#C5A059] transition-colors flex items-center gap-1 font-semibold"
                                        title="Edit Title / Change Category or Image"
                                      >
                                        <Edit2 className="w-3 h-3 text-[#C5A059]" />
                                        <span>Edit</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleDeleteImage(img);
                                        }}
                                        className="p-1 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-600 hover:text-white transition-colors ml-auto flex items-center justify-center rounded cursor-pointer"
                                        title="Delete image"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: CATEGORIES MANAGEMENT */}
              {activeTab === 'CATEGORIES' && (
                <div className="space-y-6">
                  {/* Category Form */}
                  <form onSubmit={handleSaveCategory} className="bg-white border border-[#EAE7E2] p-6 space-y-4 shadow-sm">
                    <h3 className="text-base font-bold text-[#1A1A1A] flex items-center gap-2 uppercase tracking-wide">
                      <FolderPlus className="w-5 h-5 text-[#C5A059]" />
                      {isEditingCategory ? 'Edit Category' : 'Create New Category'}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                          Category Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Metallic Roofing & Glass Work"
                          value={newCatName}
                          onChange={(e) => setNewCatName(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                          Short Description (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="Brief description of items..."
                          value={newCatDesc}
                          onChange={(e) => setNewCatDesc(e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="py-2.5 px-6 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs uppercase tracking-[0.2em] transition-colors"
                      >
                        {isEditingCategory ? 'Update Category' : 'Add Category'}
                      </button>
                      {isEditingCategory && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditingCategory(null);
                            setNewCatName('');
                            setNewCatDesc('');
                          }}
                          className="py-2.5 px-4 bg-[#EAE7E2] text-[#1A1A1A] text-xs font-semibold"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  {/* Categories List */}
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-[#1A1A1A] uppercase tracking-wide">
                      Current Categories ({categories.length})
                    </h3>

                    <div className="space-y-2">
                      {categories.map((cat, idx) => {
                        const imgCount = images.filter((i) => i.category_id === cat.id).length;
                        return (
                          <div
                            key={cat.id}
                            className="bg-white border border-[#EAE7E2] p-4 flex items-center justify-between gap-4 shadow-sm"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono px-2 py-0.5 bg-[#FAF9F6] border border-[#EAE7E2] text-[#1A1A1A] font-bold">
                                  #{idx + 1}
                                </span>
                                <h4 className="text-sm font-bold text-[#1A1A1A]">{cat.name}</h4>
                                <span className="text-[11px] px-2 py-0.5 bg-[#FAF9F6] text-[#5C554D] border border-[#EAE7E2]">
                                  {imgCount} photos
                                </span>
                              </div>
                              {cat.description && (
                                <p className="text-xs text-[#5C554D]">{cat.description}</p>
                              )}
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => handleMoveCategoryOrder(idx, 'UP')}
                                disabled={idx === 0}
                                className="p-2 border border-[#EAE7E2] bg-[#FAF9F6] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white disabled:opacity-30 transition-colors"
                                title="Move Up"
                              >
                                <ArrowUp className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleMoveCategoryOrder(idx, 'DOWN')}
                                disabled={idx === categories.length - 1}
                                className="p-2 border border-[#EAE7E2] bg-[#FAF9F6] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white disabled:opacity-30 transition-colors"
                                title="Move Down"
                              >
                                <ArrowDown className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  setIsEditingCategory(cat);
                                  setNewCatName(cat.name);
                                  setNewCatDesc(cat.description || '');
                                }}
                                className="p-2 border border-[#EAE7E2] bg-[#FAF9F6] text-[#1A1A1A] hover:bg-[#C5A059] hover:text-white transition-colors"
                                title="Edit Category"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteCategory(cat)}
                                className="p-2 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-600 hover:text-white transition-colors"
                                title="Delete Category"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: SUPABASE CONFIG & SETUP */}
              {activeTab === 'SUPABASE' && (
                <div className="space-y-6">
                  {/* Status Banner */}
                  <div className="bg-white border border-[#EAE7E2] p-6 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Database className="w-6 h-6 text-[#C5A059]" />
                        <div>
                          <h3 className="text-base font-bold text-[#1A1A1A] uppercase tracking-wide">
                            Supabase Connection Status
                          </h3>
                          <p className="text-xs text-[#5C554D]">
                            Configure your Supabase Project URL and Anon Key to directly synchronize Storage & Postgres DB.
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={handleSeedSupabase}
                        className="px-3 py-1.5 bg-[#FAF9F6] border border-[#EAE7E2] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Re-Seed Defaults
                      </button>
                    </div>

                    <form onSubmit={handleSaveSupabaseConfig} className="space-y-4 pt-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                            Supabase Project URL
                          </label>
                          <input
                            type="text"
                            placeholder="https://your-project.supabase.co"
                            value={sbUrl}
                            onChange={(e) => setSbUrl(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">
                            Supabase Anon API Key
                          </label>
                          <input
                            type="password"
                            placeholder="eyJhbGciOi..."
                            value={sbKey}
                            onChange={(e) => setSbKey(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] text-[#1A1A1A] text-sm outline-none font-mono"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="py-2.5 px-6 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs uppercase tracking-[0.2em] transition-colors"
                      >
                        Save Supabase Credentials
                      </button>
                    </form>
                  </div>

                  {/* 1-Click SQL Setup Script Generator */}
                  <div className="bg-white border border-[#EAE7E2] p-6 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-bold text-[#1A1A1A] flex items-center gap-2 uppercase tracking-wide">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          1-Click Supabase SQL Setup Script
                        </h3>
                        <p className="text-xs text-[#5C554D] mt-1">
                          Paste this into your Supabase SQL Editor to instantly create tables (categories & images) and storage policies!
                        </p>
                      </div>

                      <button
                        onClick={handleCopySqlScript}
                        className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shrink-0 transition-colors"
                      >
                        {copiedSql ? <Check className="w-4 h-4 text-[#C5A059]" /> : <Copy className="w-4 h-4" />}
                        {copiedSql ? 'Copied to Clipboard!' : 'Copy SQL Script'}
                      </button>
                    </div>

                    <pre className="bg-[#1A1A1A] p-4 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-56 border border-[#EAE7E2]">
                      {SUPABASE_SQL_SETUP_SCRIPT}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Edit Single Image Modal overlay */}
      {editingImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/80 p-4">
          <div className="bg-white border border-[#EAE7E2] p-6 shadow-2xl max-w-lg w-full space-y-4 text-[#1A1A1A]">
            <div className="flex items-center justify-between border-b border-[#EAE7E2] pb-3">
              <h4 className="text-base font-bold text-[#1A1A1A] uppercase tracking-wide flex items-center gap-2">
                <Edit2 className="w-4 h-4 text-[#C5A059]" />
                Edit Image Details
              </h4>
              <button
                onClick={() => setEditingImage(null)}
                className="p-1 hover:bg-[#FAF9F6] text-[#5C554D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">Title / Caption</label>
              <input
                type="text"
                value={editImgTitle}
                onChange={(e) => setEditImgTitle(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] outline-none text-[#1A1A1A] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">Category</label>
              <select
                value={editImgCatId}
                onChange={(e) => setEditImgCatId(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] outline-none text-[#1A1A1A] text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">Image Web URL (Optional direct replacement)</label>
              <input
                type="url"
                value={editImgUrl}
                onChange={(e) => {
                  setEditImgUrl(e.target.value);
                  if (e.target.value) setEditImgPreview(e.target.value);
                }}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#EAE7E2] focus:border-[#1A1A1A] outline-none text-[#1A1A1A] text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5C554D] uppercase mb-1">Or Replace With File</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleEditFileChange}
                className="block w-full text-xs text-[#5C554D] file:mr-3 file:py-1.5 file:px-3 file:border file:border-[#1A1A1A] file:text-xs file:font-semibold file:bg-[#1A1A1A] file:text-white hover:file:bg-[#C5A059] file:cursor-pointer"
              />
            </div>

            {(editImgPreview || editingImage.url) && (
              <div className="pt-1">
                <p className="text-[10px] text-[#5C554D] uppercase mb-1 font-semibold">Image Preview:</p>
                <img
                  src={editImgPreview || editingImage.url}
                  alt="Preview"
                  className="h-28 rounded object-contain border border-[#EAE7E2] bg-[#FAF9F6]"
                />
              </div>
            )}

            <div className="flex justify-between items-center pt-3 border-t border-[#EAE7E2]">
              <button
                type="button"
                onClick={() => {
                  const targetImg = editingImage;
                  setEditingImage(null);
                  if (targetImg) {
                    handleDeleteImage(targetImg);
                  }
                }}
                className="px-3 py-2 bg-rose-50 text-rose-600 border border-rose-200 hover:bg-rose-600 hover:text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Image</span>
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingImage(null)}
                  className="px-4 py-2 bg-[#EAE7E2] text-[#1A1A1A] text-xs font-semibold hover:bg-[#dcd8d1] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveEditImage}
                  className="px-4 py-2 bg-[#1A1A1A] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#C5A059] transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
