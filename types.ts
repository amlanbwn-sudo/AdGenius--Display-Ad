export interface BannerSize {
  id: string;
  label: string;
  width: number;
  height: number;
  category: 'Desktop' | 'Mobile' | 'Responsive' | 'Custom';
  description?: string;
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface GenerationConfig {
  prompt: string;
  selectedSize: BannerSize;
  referenceImage: File | null;
}

export interface GeneratedImage {
  url: string;
  size: BannerSize;
  prompt: string;
  timestamp: number;
}
