export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  category: string;
  features: string[];
  specifications: Record<string, string>;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}
