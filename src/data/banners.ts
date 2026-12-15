import type { CategoryId } from './categories';

import heroIstanbulImg from '../assets/images/hero_elarriis_istanbul_1797344249963.jpg';
import knitSetImg from '../assets/images/fashion_knit_set_1797344247920.jpg';
import wideDenimImg from '../assets/images/fashion_wide_denim_1797344251058.jpg';
import trenchBlazerImg from '../assets/images/fashion_trench_blazer_1797344250424.jpg';
import satinDressImg from '../assets/images/fashion_satin_dress_1797344248798.jpg';
import shoulderBagImg from '../assets/images/fashion_shoulder_bag_1797344250907.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-istanbul-collection',
    eyebrow: 'کالکشن جدید الاریس · مد روز ترکیه',
    title: 'استایل جسور و مدرن با Fit & Slay',
    subtitle:
      'ست‌های بلیزر استانبولی، جین‌های واید بگ و لباس‌های ترند زنانه و دخترانه با برش‌های متفاوت',
    ctaLabel: 'مشاهده ست استانبول',
    targetProductId: 'elarriis-istanbul-blazer-set',
    image: heroIstanbulImg,
    gradientBg: 'from-[#fff9fc] via-[#fce9f4] to-[#f9d5e8]',
  },
  {
    id: 'slide-satin-evening',
    eyebrow: 'درخشش در مهمانی‌ها',
    title: 'پیراهن‌های ساتن Velvet Rose',
    subtitle:
      'برش اریب، ریزش ابریشمی و رنگ‌بندی رز توتی و شامپاینی مناسب استایل‌های خاص شب',
    ctaLabel: 'بررسی پیراهن ساتن',
    targetProductId: 'elarriis-berry-satin-dress',
    image: satinDressImg,
    gradientBg: 'from-[#fff8fb] via-[#fbe5f1] to-[#f6cce2]',
  },
  {
    id: 'slide-knit-pastel',
    eyebrow: 'ترند دخترانه و روزمره',
    title: 'ست‌های بافت و کراپ پاستلی',
    subtitle:
      'ترکیب رنگ‌های صورتی ملایم و کرم برای ست‌کردن سریع با شلوارهای جین فاق‌بلند',
    ctaLabel: 'مشاهده تاپ و هودی',
    targetCategory: 'tops',
    image: knitSetImg,
    gradientBg: 'from-[#fff9fc] via-[#fdf0f7] to-[#f8d7e9]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-coats',
    tag: 'استایل رسمی و کژوال',
    title: 'کت بلیزر و پاییزه',
    subtitle: 'برش‌های ساختاریافته و مدرن',
    categoryId: 'coats',
    image: trenchBlazerImg,
    surfaceGradient: 'from-[#fff9fc] via-[#fdf0f7] to-[#f8d9ea]',
  },
  {
    id: 'quad-denim',
    tag: 'مد خیابانی ترکیه',
    title: 'جین واید بگ و دامن',
    subtitle: 'فاق‌بلند و بسیار خوش‌فرم',
    categoryId: 'bottoms',
    image: wideDenimImg,
    surfaceGradient: 'from-[#fdf8fc] via-[#f9ebf5] to-[#f3d6ea]',
  },
  {
    id: 'quad-dresses',
    tag: 'مجلسی و خاص',
    title: 'پیراهن‌های ساتن ترند',
    subtitle: 'درخشش ملایم و دوخت تمیز',
    categoryId: 'dresses',
    image: satinDressImg,
    surfaceGradient: 'from-[#fff7fb] via-[#fce7f3] to-[#f7cde3]',
  },
  {
    id: 'quad-bags',
    tag: 'جزئیات تکمیل استایل',
    title: 'کیف باگت و اکسسوری',
    subtitle: 'مینیمال و کاربردی',
    categoryId: 'accessories',
    image: shoulderBagImg,
    surfaceGradient: 'from-[#fffafb] via-[#fbeef5] to-[#f5d9e8]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-istanbul', name: 'Istanbul Street', subtitle: 'ترندهای روز خیابان استقلال' },
  { id: 'st-fitslay', name: 'Fit & Slay', subtitle: 'هویت جسور و جوان‌پسند الاریس' },
  { id: 'st-nisantasi', name: 'Nisantasi Chic', subtitle: 'کت و بلیزرهای کلاسیک مدرن' },
  { id: 'st-pastel', name: 'Pastel Knit', subtitle: 'بافت‌های ظریف پاستلی' },
  { id: 'st-bosphorus', name: 'Bosphorus Denim', subtitle: 'جین‌های واید و فاق‌بلند' },
  { id: 'st-velvet', name: 'Velvet Evening', subtitle: 'پیراهن‌های ساتن و مجلسی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-moda', name: 'Moda Baguette', subtitle: 'کیف‌های دوشی ساختاریافته' },
  { id: 'st-taksim', name: 'Taksim Biker', subtitle: 'کت چرم و استایل پاییزی' },
  { id: 'st-kadikoy', name: 'Kadikoy Preppy', subtitle: 'دامن‌های پیلی‌دار دخترانه' },
  { id: 'st-bebek', name: 'Bebek Resort', subtitle: 'شال ساتن و عینک آفتابی' },
  { id: 'st-capsule', name: 'Capsule Edit', subtitle: 'ست‌های مینیمال روزمره' },
  { id: 'st-turkey', name: 'Turkey Inspired', subtitle: 'الهام‌گرفته از طراحی مد ترکیه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-coats',
    title: 'کت، بلیزر و پاییزه',
    subtitle: 'از بلیزر کرم استانبول تا کت موکا اورسایز',
    categoryId: 'coats',
    image: trenchBlazerImg,
  },
  {
    id: 'spot-accessories',
    title: 'کیف باگت و اکسسوری ترند',
    subtitle: 'تکمیل‌کننده استایل روز و شب شما',
    categoryId: 'accessories',
    image: shoulderBagImg,
  },
];
