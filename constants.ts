import { BannerSize } from './types';

export const BANNER_SIZES: BannerSize[] = [
  // Top Performing Standard Sizes (Desktop/Tablet)
  {
    id: 'medium-rect',
    label: 'Medium Rectangle',
    width: 300,
    height: 250,
    category: 'Desktop',
    description: 'Very popular, fits well within text content or sidebars.'
  },
  {
    id: 'large-rect',
    label: 'Large Rectangle',
    width: 336,
    height: 280,
    category: 'Desktop',
    description: 'Great for in-content placement or at the end of articles.'
  },
  {
    id: 'leaderboard',
    label: 'Leaderboard',
    width: 728,
    height: 90,
    category: 'Desktop',
    description: 'Ideal for top-of-page placement on forums and desktops.'
  },
  {
    id: 'wide-sky',
    label: 'Wide Skyscraper',
    width: 160,
    height: 600,
    category: 'Desktop',
    description: 'Excellent for sidebar placements, high visibility.'
  },
  {
    id: 'billboard',
    label: 'Billboard',
    width: 970,
    height: 250,
    category: 'Desktop',
    description: 'A large, high-impact ad format.'
  },
  // Top Mobile Sizes
  {
    id: 'mobile-banner',
    label: 'Mobile Banner',
    width: 300,
    height: 50,
    category: 'Mobile',
    description: 'Placed at the top or bottom of mobile screens.'
  },
  {
    id: 'mobile-leaderboard',
    label: 'Mobile Leaderboard',
    width: 320,
    height: 50,
    category: 'Mobile',
    description: 'Strong mobile-specific option.'
  },
  {
    id: 'large-mobile-banner',
    label: 'Large Mobile Banner',
    width: 320,
    height: 100,
    category: 'Mobile',
    description: 'A larger mobile banner for more visibility.'
  },
  // Responsive / Recommended
  {
    id: 'resp-horizontal',
    label: 'Horizontal (1.91:1)',
    width: 1200,
    height: 628,
    category: 'Responsive',
    description: 'Google recommended for responsive display ads.'
  },
  {
    id: 'resp-square',
    label: 'Square (1:1)',
    width: 1200,
    height: 1200,
    category: 'Responsive',
    description: 'Recommended for square assets and logos.'
  },
  {
    id: 'resp-vertical',
    label: 'Vertical (4:5)',
    width: 960,
    height: 1200,
    category: 'Responsive',
    description: 'High visibility vertical format.'
  },
];
