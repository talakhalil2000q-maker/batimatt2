export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  order_index: number;
  created_at?: string;
}

export interface GalleryImage {
  id: string;
  category_id: string;
  title: string;
  url: string;
  storage_path?: string;
  order_index: number;
  width?: number;
  height?: number;
  file_size?: string;
  created_at?: string;
}

export interface ContactInfo {
  address: string;
  instagram: string;
  phone: string;
  email?: string;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  isConnected: boolean;
}
