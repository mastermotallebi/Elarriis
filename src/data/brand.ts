export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  locationLabel: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'elarriis',
  persianName: 'الاریس',
  latinName: 'Elarriis',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'Fit & Slay — استایل مدرن به سبک مد روز ترکیه',
  locationLabel: 'ترکیه · الهام‌گرفته از ترندهای روز استانبول',
  description:
    'پیش‌نمایش فروشگاه اینترنتی الاریس (Elarriis) ویژه بانوان و دختران شیک‌پوش؛ کلکسیون پوشاک مدرن، ترند و متفاوت با الهام از استایل‌های روز ترکیه.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، سایزها و موجودی‌ها به‌صورت نمونه ثبت شده‌اند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/535482968_17843200761559805_4934770302861179404_n_69b2fe4b.jpg`,
  palette: {
    primary: '#d64888',
    primaryHover: '#be2f70',
    primarySoft: 'rgba(247, 195, 223, 0.34)',
    secondary: '#0f766e',
    background: '#fffdfd',
    surface: '#ffffff',
    surfaceAlt: '#fdf2f8',
    text: '#2a1f25',
    muted: '#6b5a63',
    border: '#f3dbe9',
    dark: '#fcebf4',
    darkElevated: '#fdf4f9',
  },
  searchKeywords: [
    'کت بلیزر',
    'ست بافت و کراپ',
    'شلوار جین بگ',
    'پیراهن ساتن',
    'هودی کراپ',
    'کیف مینی باگت',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
