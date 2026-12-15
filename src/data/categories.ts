export type CategoryId =
  | 'all'
  | 'coats'
  | 'tops'
  | 'bottoms'
  | 'dresses'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های منتخب زنانه و دخترانه در الاریس',
  },
  {
    id: 'coats',
    title: 'کت و بلیزر',
    shortTitle: 'کت و بلیزر',
    description: 'کت‌های بلیزر استایل استانبول، کت چرم کراپ و اورسایزهای مدرن',
  },
  {
    id: 'tops',
    title: 'بافت، کراپ و هودی',
    shortTitle: 'تاپ و هودی',
    description: 'ست‌های بافت ریز، کراپ‌تاپ و هودی‌های روزمره دخترانه',
  },
  {
    id: 'bottoms',
    title: 'جین، بگ و دامن',
    shortTitle: 'شلوار و دامن',
    description: 'شلوارهای جین واید بگ فاق‌بلند و دامن‌های پیلی‌دار ترند',
  },
  {
    id: 'dresses',
    title: 'پیراهن و مجلسی',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های ساتن میدی و استایل‌های شیک مهمانی',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های دوشی مینی باگت، شال ساتن و اکسسوری‌های تکمیل استایل',
  },
];
