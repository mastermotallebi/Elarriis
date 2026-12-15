import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'shoppingBag'
  | 'heart'
  | 'scissors'
  | 'gem'
  | 'sun'
  | 'layers';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-istanbul-set',
    title: 'استایل استانبول',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ست کت بلیزر و شلوار واید Istanbul Classic',
        caption: 'الهام‌گرفته از مد روز خیابان‌های استانبول با دوخت تمیز و تن‌خور مدرن.',
        accentLabel: 'کالکشن ویژه',
        targetProductId: 'elarriis-istanbul-blazer-set',
        gradientClass: 'from-[#fff9fc] via-[#fcebf4] to-[#f7c3df]',
      },
      {
        id: 'st-1-2',
        headline: 'هماهنگی کامل با کیف باگت و کفش تخت',
        caption: 'امکان انتخاب سایز و رنگ‌بندی نمونه در صفحه جزئیات کالا.',
        accentLabel: 'Fit & Slay',
        targetProductId: 'elarriis-istanbul-blazer-set',
        gradientClass: 'from-[#ffffff] via-[#fdf0f7] to-[#f7c3df]',
      },
    ],
  },
  {
    id: 'story-knit-set',
    title: 'بافت پاستلی',
    icon: 'heart',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'ست بافت و کراپ Blush Rib',
        caption: 'ترکیب صورتی پاستلی و شیری با بافت کبریتی نرم برای استایل دخترانه و لطیف.',
        accentLabel: 'پیشنهاد الاریس',
        targetProductId: 'elarriis-blush-knit-set',
        gradientClass: 'from-[#fff7fb] via-[#fce7f3] to-[#f9d0e7]',
      },
    ],
  },
  {
    id: 'story-wide-denim',
    title: 'جین واید بگ',
    icon: 'layers',
    slides: [
      {
        id: 'st-3-1',
        headline: 'شلوار جین فاق‌بلند Bosphorus Baggy',
        caption: 'برش آزاد، سنگ‌شوی روشن و ایستایی استاندارد در سایزهای ۳۶ تا ۴۰.',
        accentLabel: 'مد خیابانی',
        targetProductId: 'elarriis-baggy-denim',
        gradientClass: 'from-[#ffffff] via-[#f9eff6] to-[#f5d5e8]',
      },
    ],
  },
  {
    id: 'story-satin-dress',
    title: 'پیراهن ساتن',
    icon: 'gem',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'درخشش ابریشمی با Velvet Rose Slip',
        caption: 'پیراهن میدی ساتن رز توتی مناسب مهمانی‌ها و استایل مجلسی مدرن.',
        accentLabel: 'استایل شب',
        targetProductId: 'elarriis-berry-satin-dress',
        gradientClass: 'from-[#fff8fc] via-[#fce5f2] to-[#f7c3df]',
      },
    ],
  },
  {
    id: 'story-mocha-blazer',
    title: 'کت اورسایز',
    icon: 'scissors',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کت پاییزه Nisantasi در رنگ موکا و اسپرسو',
        caption: 'طراحی مینیمال با یقه انگلیسی خوش‌فرم برای لایه‌پوشی در روزهای خنک.',
        accentLabel: 'فصل پاییز',
        targetProductId: 'elarriis-mocha-blazer',
        gradientClass: 'from-[#fffaf8] via-[#fcede9] to-[#f7d8e8]',
      },
    ],
  },
  {
    id: 'story-baguette',
    title: 'کیف باگت',
    icon: 'shoppingBag',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کیف مینی باگت Moda Clasp',
        caption: 'طراحی ساختاریافته با قفل طلایی و دو بند دوشی و کراس‌بادی.',
        accentLabel: 'اکسسوری',
        targetProductId: 'elarriis-baguette-bag',
        gradientClass: 'from-[#ffffff] via-[#fdf2f8] to-[#f7c3df]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی کراپ',
    icon: 'shirt',
    badge: 'جذاب',
    slides: [
      {
        id: 'st-7-1',
        headline: 'هودی زیپ‌دار Fit & Slay Street',
        caption: 'فرم کراپ راحت با رنگ صورتی برند الاریس برای استایل روزمره و اسپرت.',
        accentLabel: 'دخترانه و اسپرت',
        targetProductId: 'elarriis-crop-zip-hoodie',
        gradientClass: 'from-[#fff7fb] via-[#fcebf4] to-[#f7c3df]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال و عینک',
    icon: 'sun',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست اکسسوری Bebek Chic',
        caption: 'شال ساتن ابریشمی همراه با عینک آفتابی کَت‌آی برای تکمیل تیپ روزانه.',
        accentLabel: 'اکسسوری شیک',
        targetProductId: 'elarriis-silk-scarf-set',
        gradientClass: 'from-[#fff9fc] via-[#fdf2f8] to-[#f9d5e8]',
      },
    ],
  },
];
