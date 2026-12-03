export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type ProductCategory = 'all' | 'oil-products' | 'brass-components';

export interface ProductEntry {
  id: string;
  index: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  name: string;
  shortDescription: string;
  application: string;
  packagingNote: string;
  image: string;
  webpImage: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  inquirySubject: string;
}

export interface ApplicationStage {
  index: string;
  title: string;
  summary: string;
  focusArea: string;
}

export interface QualityPillar {
  index: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  brandName: 'Bipin Petroleum Company',
  brandPrimary: 'BIPIN PETROLEUM',
  brandSecondary: 'COMPANY',
  parentGroup: 'Mehta Group of Companies',
  parentShort: 'MEHTA',
  parentSub: 'GROUP OF COMPANIES',
  email: 'bhushanmehta1992@gmail.com',
  phoneDisplay: '+91 70160 99583',
  phoneHref: 'tel:+917016099583',
  whatsappHref: 'https://wa.me/917016099583',
  whatsappProfileName: 'Bipin Petroleum Co.',
  linkedinHref: 'https://www.linkedin.com/in/bhushan-mehta-aa942814a/',
  linkedinProfileName: 'Bhushan Mehta',
  address: '56, Digvijay Plot, Near Oshwal Hospital, Jamnagar',
  locationPlaceholder: 'Jamnagar',
  addressPlaceholder: '56, Digvijay Plot, Near Oshwal Hospital, Jamnagar',
  industrySummary: 'Industrial chemical solutions for brass polishing, buffing, and surface finishing.',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'products', label: 'Our Products', href: '#products' },
  { id: 'applications', label: 'Applications', href: '#applications' },
  { id: 'quality', label: 'Quality', href: '#quality' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_IMAGE = {
  src: '/assets/aistudio/c66700-manganese-brass-250x250-removebg-preview_adb850c6.png',
  webpSrc: '/assets/optimized/hero-brass-rods.webp',
  width: 250,
  height: 167,
  alt: 'Precision-turned solid brass cylindrical rods displaying a warm polished metallic finish',
};

export const ABOUT_IMAGE = {
  src: '/assets/aistudio/image_b341dfb0.png',
  webpSrc: '/assets/optimized/about-trust.webp',
  width: 507,
  height: 394,
  alt: 'Business partnership handshake symbolizing trust, reliability, and dedicated industrial support',
};

export const APPLICATIONS_IMAGE = {
  src: '/assets/optimized/applications-brass-1376.jpg',
  webpSrcSet:
    '/assets/optimized/applications-brass-768.webp 768w, /assets/optimized/applications-brass-1376.webp 1376w',
  sizes: '(min-width: 1024px) 680px, 100vw',
  width: 1376,
  height: 768,
  alt: 'Precision-finished solid brass valve bodies, nuts, tubes, bushings, and plates arranged on an industrial surface',
};

export const APPLICATION_PROCESS_IMAGES = {
  polishing: {
    src: '/assets/optimized/app-polishing-900.jpg',
    webpSrc: '/assets/optimized/app-polishing-900.webp',
    width: 900,
    height: 672,
    alt: 'Polished solid brass cylinders and hardware beside industrial chemical containers',
  },
  buffing: {
    src: '/assets/optimized/app-buffing-900.jpg',
    webpSrc: '/assets/optimized/app-buffing-900.webp',
    width: 900,
    height: 672,
    alt: 'Industrial cotton buffing wheel refining a solid brass rod on a lathe',
  },
};

export const QUALITY_IMAGES = {
  drums: {
    src: '/assets/optimized/quality-drums-1000.jpg',
    webpSrc: '/assets/optimized/quality-drums-1000.webp',
    width: 1000,
    height: 747,
    alt: 'Orderly steel and HDPE industrial oil drums beside amber sample bottles and turned brass cylinders',
  },
  inspection: {
    src: '/assets/optimized/about-workshop-1200.jpg',
    webpSrcSet:
      '/assets/optimized/about-workshop-768.webp 768w, /assets/optimized/about-workshop-1200.webp 1200w',
    sizes: '(min-width: 1024px) 580px, 100vw',
    width: 1200,
    height: 896,
    alt: 'Finished solid brass rods, nuts, and precision components arranged on an industrial inspection table',
  },
};

export const CONTACT_IMAGE = {
  src: '/assets/optimized/contact-dispatch-960.jpg',
  webpSrc: '/assets/optimized/contact-dispatch-960.webp',
  width: 960,
  height: 536,
  alt: 'Sealed industrial oil drums on pallets alongside stacked solid brass rods in an orderly dispatch bay',
};

export const OIL_CATEGORY_POSTER = {
  src: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_9.30.31_PM_5afc6811.jpeg',
  webpSrc: '/assets/optimized/oil-distributor-poster.webp',
  width: 1200,
  height: 800,
  alt: 'Bipin Petroleum Co. Jamnagar — Authorised Distributor for MAK Lubricants, SERVO Lubricants, Mobil, HP, and Gowel Chemical',
};

export const BRASS_CATEGORY_POSTER = {
  src: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_7.29.06_AM_c066fe19.jpeg',
  webpSrc: '/assets/optimized/brass-components-banner.webp',
  width: 1200,
  height: 800,
  alt: 'S.S. Screw — Stainless Steel Screws (SS 304 / SS 316) for industrial and commercial use: anti-corrosion, high strength, premium quality, wide range',
};

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'oil-products', label: 'Oil Products' },
  { id: 'brass-components', label: 'Brass Components' },
];

export const PRODUCT_CATALOG: ProductEntry[] = [
  {
    id: 'transformer-oil',
    index: '01',
    category: 'oil-products',
    categoryLabel: 'Oil Products',
    name: 'Transformer Oil',
    shortDescription:
      'Clear industrial-grade transformer oil supplied for electrical transformers and power equipment requiring dependable consistency and reliable supply.',
    application: 'Electrical transformers & industrial electrical equipment',
    packagingNote: 'Grades & commercial packaging sizes provided on inquiry',
    image: '/assets/optimized/transformer-oil.jpg',
    webpImage: '/assets/optimized/transformer-oil.webp',
    imageWidth: 597,
    imageHeight: 800,
    imageAlt: 'Clear Transformer Oil displayed in a 1000ml borosilicate glass beaker',
    inquirySubject: 'Transformer Oil',
  },
  {
    id: 'quenching-oil',
    index: '02',
    category: 'oil-products',
    categoryLabel: 'Oil Products',
    name: 'Quenching Oil',
    shortDescription:
      'Industrial quenching oil supplied in commercial pails, carboys, and bulk drums to support controlled metal cooling and heat-treatment workflows.',
    application: 'Industrial heat treatment & metal quenching operations',
    packagingNote: 'Available in commercial pails, carboys & bulk drums — details on inquiry',
    image: '/assets/optimized/quenching-oil.jpg',
    webpImage: '/assets/optimized/quenching-oil.webp',
    imageWidth: 597,
    imageHeight: 800,
    imageAlt: 'Quenching Oil industrial drums, 20-litre and 50-litre carboys, and commercial pails',
    inquirySubject: 'Quenching Oil',
  },
  {
    id: 'slide-oil',
    index: '03',
    category: 'oil-products',
    categoryLabel: 'Oil Products',
    name: 'Slide Oil',
    shortDescription:
      'Industrial slideway lubricating oil formulated for machine-tool guideways, slides, and gear mechanisms requiring smooth, dependable lubrication.',
    application: 'Machine tool slideways, guideways & precision mechanical drives',
    packagingNote: 'Specific product grades & pack sizes provided on inquiry',
    image: '/assets/optimized/slide-oil.jpg',
    webpImage: '/assets/optimized/slide-oil.webp',
    imageWidth: 597,
    imageHeight: 800,
    imageAlt: 'Golden Slide Oil pouring onto precision machined metal gears',
    inquirySubject: 'Slide Oil',
  },
  {
    id: 'cutting-oil',
    index: '04',
    category: 'oil-products',
    categoryLabel: 'Oil Products',
    name: 'Cutting Oil',
    shortDescription:
      'Metalworking cutting oil designed for CNC machining, turning, drilling, and metal cutting workflows across brass and industrial metal workshops.',
    application: 'CNC machining, turning, drilling & metal cutting operations',
    packagingNote: 'Specific product grades & pack sizes provided on inquiry',
    image: '/assets/optimized/cutting-oil.jpg',
    webpImage: '/assets/optimized/cutting-oil.webp',
    imageWidth: 597,
    imageHeight: 800,
    imageAlt: 'Cutting Oil coolant stream applied during precision CNC metal machining',
    inquirySubject: 'Cutting Oil',
  },
];

export const APPLICATION_STAGES: ApplicationStage[] = [
  {
    index: '01',
    title: 'Brass Polishing',
    summary:
      'Supports the initial surface brightening stage on turned, extruded, and cast brass parts, helping remove dullness and prepare components for uniform appearance.',
    focusArea: 'Rods, fittings & machined brass parts',
  },
  {
    index: '02',
    title: 'Industrial Buffing',
    summary:
      'Works alongside mechanical buffing wheels and finishing lines to refine surface texture and bring out an even, clean metallic sheen across production batches.',
    focusArea: 'Hardware, valves & turned components',
  },
  {
    index: '03',
    title: 'Final Brass Finishing',
    summary:
      'Delivers controlled final-stage chemical finishing so completed brass parts present clean, dependable surface consistency ready for downstream assembly or dispatch.',
    focusArea: 'Industrial & commercial brass output',
  },
];

export const QUALITY_PILLARS: QualityPillar[] = [
  {
    index: '01',
    title: 'Consistent Batch Reliability',
    description:
      'Industrial finishing workflows depend on predictable results. Our focus is on supplying chemical solutions that perform dependably from one order to the next.',
  },
  {
    index: '02',
    title: 'Purpose-Built Industrial Focus',
    description:
      'Rather than spreading across unrelated lines, Bipin Petroleum Company remains concentrated on chemicals for brass polishing, buffing, and finishing operations.',
  },
  {
    index: '03',
    title: 'Direct Business Support',
    description:
      'Operating under Mehta Group of Companies, we maintain straightforward communication, practical order coordination, and responsive support for commercial buyers.',
  },
];
