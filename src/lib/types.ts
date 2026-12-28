export type CategorySlug =
  | "girls"
  | "boys"
  | "baby"
  | "ethnic"
  | "nightwear"
  | "accessories";

export type ProductColor = { name: string; hex: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  mrp?: number;
  shortDescription: string;
  description: string;
  details: string[];
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  badge?: string;
  featured: boolean;
  bestseller: boolean;
  inStock: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Settings = {
  storeName: string;
  tagline: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  hours: string;
  mapUrl: string;
  instagram: string;
  facebook: string;
  youtube: string;
  announcement: string;
};

export type EnquiryStatus =
  | "new"
  | "contacted"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type EnquiryItem = {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  qty: number;
};

export type Enquiry = {
  id: string;
  ref: string;
  name: string;
  phone: string;
  city: string;
  note: string;
  items: EnquiryItem[];
  total: number;
  status: EnquiryStatus;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type SeedData = {
  settings: Settings;
  products: Product[];
  enquiries: Enquiry[];
  messages: ContactMessage[];
};
