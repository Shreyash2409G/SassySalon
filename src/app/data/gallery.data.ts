export interface GalleryItem {
  category: string;
  label: string;
  image?: string;
}

export const GALLERY: GalleryItem[] = [
  // --- Hair transformations ---
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair1.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair2.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair3.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair4.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair5.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair6.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair7.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair8.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair9.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair10.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair11.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair12.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair13.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair14.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair15.jpeg' },
  { category: 'hair', label: 'Hair Transformation', image: 'assets/images/gallery/Hair16.jpeg' },

  // --- Before / After ---
  { category: 'beforeafter', label: 'Before & After', image: 'assets/images/gallery/BeforeAfter1.jpeg' },
  { category: 'beforeafter', label: 'Before & After', image: 'assets/images/gallery/BeforeAfter2.jpeg' },
];

export const GALLERY_FILTERS = [
  'all',
  'hair',
  'beforeafter'
];

export const GAL_GRADIENTS = [
  'linear-gradient(135deg, var(--primary), var(--secondary))',
  'linear-gradient(135deg, var(--accent), var(--primary))',
  'linear-gradient(135deg, var(--secondary), #fff)',
  'linear-gradient(135deg, var(--primary), #fff)',
  'linear-gradient(160deg, var(--accent), var(--secondary))',
];