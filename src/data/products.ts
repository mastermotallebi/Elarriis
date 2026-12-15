import type { CategoryId } from './categories';

import heroIstanbulImg from '../assets/images/hero_elarriis_istanbul_1797344249963.jpg';
import knitSetImg from '../assets/images/fashion_knit_set_1797344247920.jpg';
import wideDenimImg from '../assets/images/fashion_wide_denim_1797344251058.jpg';
import trenchBlazerImg from '../assets/images/fashion_trench_blazer_1797344250424.jpg';
import satinDressImg from '../assets/images/fashion_satin_dress_1797344248798.jpg';
import shoulderBagImg from '../assets/images/fashion_shoulder_bag_1797344250907.jpg';
import hoodieCropSvg from '../assets/images/fashion_hoodie_crop.svg';
import leatherJacketSvg from '../assets/images/fashion_leather_jacket.svg';
import pleatedSkirtSvg from '../assets/images/fashion_pleated_skirt.svg';
import silkScarfSvg from '../assets/images/fashion_silk_scarf_glasses.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'elarriis-istanbul-blazer-set',
    title: 'ست کت بلیزر و شلوار واید الاریس مدل Istanbul Classic',
    englishModel: 'Elarriis Istanbul Blazer Set',
    brandName: 'Elarriis',
    categoryId: 'coats',
    categoryLabel: 'کت و بلیزر',
    image: heroIstanbulImg,
    gallery: [heroIstanbulImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ست دو تکه کت بلیزر و شلوار راسته گشاد با برش مدرن استانبولی، مناسب استایل روزمره شیک و قرارهای رسمی.',
    fullDescription:
      'این ست دو تکه به‌عنوان محصول شاخص پیش‌نمایش الاریس، ترکیب دوخت تمیز بلیزر کلاسیک با شلوار فاق‌بلند واید لگ را به نمایش می‌گذارد. تمامی اطلاعات سایز، قیمت و موجودی این کالا به‌صورت نمایشی ثبت شده‌اند.',
    variants: [
      {
        id: 'ist-cream-s',
        label: 'کرم استخوانی · سایز S (۳۶)',
        colorName: 'کرم استخوانی',
        colorHex: '#ede3d6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (۳۶ - ۳۸)',
        price: 4850000,
        originalPrice: 5450000,
        stock: 8,
        image: heroIstanbulImg,
      },
      {
        id: 'ist-cream-m',
        label: 'کرم استخوانی · سایز M (۳۸-۴۰)',
        colorName: 'کرم استخوانی',
        colorHex: '#ede3d6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸ - ۴۰)',
        price: 4850000,
        originalPrice: 5450000,
        stock: 6,
        image: heroIstanbulImg,
      },
      {
        id: 'ist-charcoal-l',
        label: 'مشکی ذغالی · سایز L (۴۲)',
        colorName: 'مشکی ذغالی',
        colorHex: '#272025',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۲)',
        price: 4950000,
        stock: 0,
        image: heroIstanbulImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی لطیف با آستر سبک تنفس‌پذیر' },
      { label: 'فرم و تن‌خور', value: 'کت نیمه‌اورسایز + شلوار فاق‌بلند واید لگ' },
      { label: 'سبک طراحی', value: 'کژوال شیک الهام‌گرفته از مد خیابانی استانبول' },
      { label: 'مناسب برای', value: 'بهار، پاییز و دورهمی‌های نیمه‌رسمی' },
      { label: 'نحوه شست‌وشو', value: 'خشک‌شویی یا شست‌وشوی ملایم با آب سرد' },
    ],
    faqs: [
      {
        question: 'آیا قد شلوار برای کفش تخت و پاشنه‌دار مناسب است؟',
        answer: 'در طراحی نمونه این ست، شلوار با قد استاندارد حدود ۱۰۴ سانتی‌متر در نظر گرفته شده است تا هم با کتانی سفید و هم با صندل یا کفش پاشنه‌دار هماهنگ باشد.',
      },
      {
        question: 'آیا امکان انتخاب جداگانه سایز برای این ست وجود دارد؟',
        answer: 'در این پیش‌نمایش، تنوع‌ها به‌صورت سایز استاندارد ۳۶ تا ۴۲ برای کل ست تعریف شده‌اند.',
      },
    ],
  },
  {
    id: 'elarriis-blush-knit-set',
    title: 'ست دو تکه بافت ریز و کراپ‌تاپ الاریس مدل Blush Rib',
    englishModel: 'Elarriis Blush Rib Knit Set',
    brandName: 'Elarriis',
    categoryId: 'tops',
    categoryLabel: 'بافت، کراپ و هودی',
    image: knitSetImg,
    gallery: [knitSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'جدید',
    bestSellerRank: 2,
    shortDescription:
      'ست کاردیگان دکمه‌دار و تاپ بندپهن از بافت کبریتی ظریف به رنگ صورتی پاستلی، هماهنگ با هویت جوان‌پسند Fit & Slay.',
    fullDescription:
      'مدل Blush Rib ترکیبی دخترانه، سبک و بسیار خوش‌فرم برای لایه‌پوشی در استایل‌های روزمره است. قابلیت استفاده هم‌زمان یا مجزا هر دو تکه، آزادی عمل بیشتری در ست‌کردن با شلوار جین بگ یا دامن فراهم می‌کند. (اطلاعات و قیمت نمونه)',
    variants: [
      {
        id: 'blush-pink-sm',
        label: 'صورتی پاستلی · فری‌سایز S-M',
        colorName: 'صورتی پاستلی',
        colorHex: '#e7b2be',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S-M (۳۶ تا ۴۰)',
        price: 2290000,
        originalPrice: 2650000,
        stock: 14,
        image: knitSetImg,
      },
      {
        id: 'blush-cream-ml',
        label: 'شیری وانیلی · فری‌سایز M-L',
        colorName: 'شیری وانیلی',
        colorHex: '#f3ede5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M-L (۳۸ تا ۴۲)',
        price: 2390000,
        stock: 9,
        image: knitSetImg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: 'بافت ویسکوز و نخ پنبه‌ای نرم با کشسانی بالا' },
      { label: 'اقلام ست', value: 'تاپ کراپ یقه گرد + کاردیگان دکمه‌دار آستین‌بلند' },
      { label: 'تن‌خور', value: 'اسلیم فیت منعطف (مناسب استایل دخترانه و مدرن)' },
      { label: 'شست‌وشو', value: 'شست‌وشوی دستی با آب ۳۰ درجه و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [
      {
        question: 'آیا بافت آن بدن‌نماست یا پرز می‌دهد؟',
        answer: 'بافت کبریتی متراکم این مدل نمونه طوری در نظر گرفته شده که ایستایی یکدست و لطافت مناسب استفاده روزانه داشته باشد.',
      },
    ],
  },
  {
    id: 'elarriis-baggy-denim',
    title: 'شلوار جین واید لگ فاق‌بلند الاریس مدل Bosphorus Baggy',
    englishModel: 'Elarriis Bosphorus Wide Denim',
    brandName: 'Elarriis',
    categoryId: 'bottoms',
    categoryLabel: 'جین، بگ و دامن',
    image: wideDenimImg,
    gallery: [wideDenimImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'شلوار جین فاق‌بلند با پاچه آزاد و سنگ‌شوی آبی روشن، الهام‌گرفته از استایل خیابانی ترند ترکیه.',
    fullDescription:
      'Bosphorus Baggy برای خلق یک استایل کژوال اما خوش‌فرم طراحی شده است؛ کمر فاق‌بلند آن در کنار کراپ‌تاپ یا کت بلیزر تعادل تناسب زیبایی می‌سازد. مشخصات و موجودی به‌صورت نمونه درج شده‌اند.',
    variants: [
      {
        id: 'denim-ice-36',
        label: 'آبی یخی سنگ‌شور · سایز ۳۶',
        colorName: 'آبی یخی سنگ‌شور',
        colorHex: '#7fa7cc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 2780000,
        originalPrice: 3180000,
        stock: 10,
        image: wideDenimImg,
      },
      {
        id: 'denim-ice-38',
        label: 'آبی یخی سنگ‌شور · سایز ۳۸',
        colorName: 'آبی یخی سنگ‌شور',
        colorHex: '#7fa7cc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 2780000,
        originalPrice: 3180000,
        stock: 12,
        image: wideDenimImg,
      },
      {
        id: 'denim-dark-40',
        label: 'آبی نیلی کلاسیک · سایز ۴۰',
        colorName: 'آبی نیلی کلاسیک',
        colorHex: '#2f4562',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 2850000,
        stock: 5,
        image: wideDenimImg,
      },
    ],
    specs: [
      { label: 'جنس جین (نمونه)', value: '۱۰۰٪ پنبه دنیم بدون کش با گرماژ استاندارد چهارفصل' },
      { label: 'مدل کمر و پاچه', value: 'فاق‌بلند (High-Waist) با برش آزاد واید لگ' },
      { label: 'جزئیات دوخت', value: 'پنج‌جیب کلاسیک با دکمه و پرچ فلزی' },
      { label: 'پیشنهاد ست', value: 'هماهنگ با کت کراپ، بافت فیت یا کت بلیزر' },
    ],
    faqs: [
      {
        question: 'آیا جین بعد از شست‌وشو تغییر سایز می‌دهد؟',
        answer: 'در پارچه‌های دنیم تمام‌پنبه نمونه، شست‌وشوی پشت‌ورو با آب سرد باعث حفظ رنگ و فرم پاچه می‌شود.',
      },
    ],
  },
  {
    id: 'elarriis-mocha-blazer',
    title: 'کت پاییزه اورسایز الاریس مدل Nisantasi Wool-Touch',
    englishModel: 'Elarriis Nisantasi Blazer',
    brandName: 'Elarriis',
    categoryId: 'coats',
    categoryLabel: 'کت و بلیزر',
    image: trenchBlazerImg,
    gallery: [trenchBlazerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کت اورسایز پاییزه و زمستانه با بافت لطیف موکا، یقه انگلیسی و اپل‌های ظریف سرشانه.',
    fullDescription:
      'کت مدل Nisantasi برای طرفداران استایل مینیمال و شیک ترکیه‌ای انتخابی کاربردی است که روی بافت یقه اسکی، شومیز یا شلوار راسته جلوه‌ای خاص ایجاد می‌کند. (نمونه نمایشی)',
    variants: [
      {
        id: 'mocha-s',
        label: 'قهوه‌ای موکا · سایز S (۳۶-۳۸)',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#9d7458',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (۳۶ - ۳۸)',
        price: 4290000,
        originalPrice: 4890000,
        stock: 7,
        image: trenchBlazerImg,
      },
      {
        id: 'mocha-m',
        label: 'قهوه‌ای موکا · سایز M (۴۰-۴۲)',
        colorName: 'قهوه‌ای موکا',
        colorHex: '#9d7458',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۴۰ - ۴۲)',
        price: 4290000,
        originalPrice: 4890000,
        stock: 4,
        image: trenchBlazerImg,
      },
      {
        id: 'espresso-l',
        label: 'اسپرسو تیره · سایز L (۴۲-۴۴)',
        colorName: 'اسپرسو تیره',
        colorHex: '#3b2b25',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۲ - ۴۴)',
        price: 4390000,
        stock: 3,
        image: trenchBlazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب فوتر لطیف و پلی‌استر ضدپرز با آستر کامل' },
      { label: 'برش و استایل', value: 'اورسایز ساختاریافته با دکمه‌های لاکی هم‌رنگ' },
      { label: 'جیب‌ها', value: 'دو جیب پاکتی کاربردی در طرفین' },
      { label: 'مناسب فصل', value: 'پاییز و روزهای خنک زمستان' },
    ],
    faqs: [
      {
        question: 'آیا فرم این کت آزاد است یا باید یک سایز بزرگ‌تر انتخاب کرد؟',
        answer: 'برش این مدل به‌صورت اورسایز طراحی شده؛ بنابراین انتخاب سایز معمول خودتان برای لایه‌پوشی روی بافت کافی است.',
      },
    ],
  },
  {
    id: 'elarriis-berry-satin-dress',
    title: 'پیراهن میدی ساتن الاریس مدل Velvet Rose Slip',
    englishModel: 'Elarriis Satin Berry Dress',
    brandName: 'Elarriis',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و مجلسی',
    image: satinDressImg,
    gallery: [satinDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 5,
    shortDescription:
      'پیراهن میدی ساتن براق با برش اریب، بندهای ظریف و درخشش خاص به رنگ رز توتی.',
    fullDescription:
      'پیراهن Velvet Rose با الهام از طراحی‌های مجلسی مدرن ترکیه، ایستایی روان روی اندام و درخشش ملایمی زیر نور دارد و می‌تواند به‌تنهایی یا همراه با کت بلیزر استایل شود. (اطلاعات نمونه)',
    variants: [
      {
        id: 'berry-36',
        label: 'رز توتی عمیق · سایز ۳۶',
        colorName: 'رز توتی',
        colorHex: '#9c204f',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 3450000,
        originalPrice: 3980000,
        stock: 6,
        image: satinDressImg,
      },
      {
        id: 'berry-38',
        label: 'رز توتی عمیق · سایز ۳۸',
        colorName: 'رز توتی',
        colorHex: '#9c204f',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 3450000,
        originalPrice: 3980000,
        stock: 9,
        image: satinDressImg,
      },
      {
        id: 'champagne-40',
        label: 'شامپاینی · سایز ۴۰',
        colorName: 'شامپاینی',
        colorHex: '#e5d3c5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۴۰ (L)',
        price: 3550000,
        stock: 4,
        image: satinDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات ابریشمی با ریزش نرم و لطیف' },
      { label: 'قد پیراهن', value: 'میدی (حدود ۱۱۸ سانتی‌متر)' },
      { label: 'جزئیات بالاتنه', value: 'یقه صاف مدرن با دوخت پنس فرم‌دهنده و بند قابل تنظیم' },
      { label: 'نگهداری', value: 'بخاردهی با دمای پایین و شست‌وشوی ملایم' },
    ],
    faqs: [
      {
        question: 'آیا بندهای پیراهن قابلیت تنظیم اندازه دارند؟',
        answer: 'بله، در مشخصات نمونه این مدل بندهای ظریف دارای حلقه تنظیم قد هستند.',
      },
    ],
  },
  {
    id: 'elarriis-baguette-bag',
    title: 'کیف دوشی مینی باگت چرم الاریس مدل Moda Clasp',
    englishModel: 'Elarriis Moda Baguette Bag',
    brandName: 'Elarriis',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: shoulderBagImg,
    gallery: [shoulderBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'کیف دوشی ساختاریافته با قفل فلزی طلایی مینیمال و بند قابل تنظیم برای استایل روز و شب.',
    fullDescription:
      'Moda Clasp مکملی جمع‌وجور و شیک برای انواع ست‌های کژوال و مجلسی الاریس است. فرم باکس مستحکم آن در کنار قفل طلایی مینیمال، جزئیات استایل شما را تکمیل می‌کند. (اطلاعات نمونه)',
    variants: [
      {
        id: 'bag-black-std',
        label: 'مشکی مات · قفل طلایی',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'نوع بند',
        optionValue: 'دوشی کوتاه + بند بلند کراس‌بادی',
        price: 1980000,
        originalPrice: 2350000,
        stock: 15,
        image: shoulderBagImg,
      },
      {
        id: 'bag-rose-std',
        label: 'رزگلد ملایم · قفل طلایی',
        colorName: 'رزگلد ملایم',
        colorHex: '#dfa3b9',
        optionGroupLabel: 'نوع بند',
        optionValue: 'دوشی کوتاه + بند بلند کراس‌بادی',
        price: 2050000,
        stock: 8,
        image: shoulderBagImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم صنعتی درجه‌یک با بافت صاف و مقاوم در برابر خط‌وخش' },
      { label: 'ابعاد تقریبی', value: '۲۳ × ۱۴ × ۷ سانتی‌متر' },
      { label: 'یراق‌آلات', value: 'قفل چرخشی فلزی آبکاری طلایی با ماندگاری رنگ' },
      { label: 'فضای داخلی', value: 'محفظه اصلی آستردار + جیب زیپ‌دار کارت' },
    ],
    faqs: [
      {
        question: 'آیا گوشی هوشمند سایز بزرگ داخل کیف جا می‌شود؟',
        answer: 'بله، عرض ۲۳ سانتی‌متری کیف فضای کافی برای گوشی، کیف پول کوچک و کلید را دارد.',
      },
    ],
  },
  {
    id: 'elarriis-crop-zip-hoodie',
    title: 'هودی زیپ‌دار کراپ الاریس مدل Fit & Slay Street',
    englishModel: 'Elarriis Street Crop Hoodie',
    brandName: 'Elarriis',
    categoryId: 'tops',
    categoryLabel: 'بافت، کراپ و هودی',
    image: hoodieCropSvg,
    gallery: [hoodieCropSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'هودی زیپ‌دار کراپ دخترانه با کلاه دولایه و کش‌بافت کمر، مناسب استایل اسپرت و کژوال.',
    fullDescription:
      'این هودی کراپ با الهام از شعار Fit & Slay برای استایل‌های پرانرژی روزمره، باشگاه و دانشگاه طراحی شده و در کنار شلوار بگ یا دامن جین ترکیبی جذاب می‌سازد. (مدل نمونه)',
    variants: [
      {
        id: 'hoodie-pink-s',
        label: 'صورتی الاریس · سایز S',
        colorName: 'صورتی الاریس',
        colorHex: '#f4a8cd',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (۳۶ - ۳۸)',
        price: 1690000,
        originalPrice: 1950000,
        stock: 18,
        image: hoodieCropSvg,
      },
      {
        id: 'hoodie-pink-m',
        label: 'صورتی الاریس · سایز M',
        colorName: 'صورتی الاریس',
        colorHex: '#f4a8cd',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸ - ۴۰)',
        price: 1690000,
        originalPrice: 1950000,
        stock: 11,
        image: hoodieCropSvg,
      },
      {
        id: 'hoodie-plum-l',
        label: 'آلبالویی تیره · سایز L',
        colorName: 'آلبالویی تیره',
        colorHex: '#831843',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰ - ۴۲)',
        price: 1750000,
        stock: 6,
        image: hoodieCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه‌ای لطیف بدون پرزدهی' },
      { label: 'قد لباس', value: 'کراپ روی خط کمر (حدود ۴۶ سانتی‌متر)' },
      { label: 'جزئیات', value: 'زیپ فلزی تمام‌قد و کلاه بنددار دولایه' },
    ],
    faqs: [
      {
        question: 'آیا داخل هودی کرک دارد؟',
        answer: 'در نسخه چهارفصل نمونه، روی داخلی پارچه لطیف و بدون ضخامت بیش‌ازحد است تا زیر کت نیز به‌راحتی پوشیده شود.',
      },
    ],
  },
  {
    id: 'elarriis-biker-leather-jacket',
    title: 'کت چرم کراپ الاریس مدل Taksim Biker',
    englishModel: 'Elarriis Taksim Biker Jacket',
    brandName: 'Elarriis',
    categoryId: 'coats',
    categoryLabel: 'کت و بلیزر',
    image: leatherJacketSvg,
    gallery: [leatherJacketSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کت چرم موتورکراس جسورانه با یقه برگردان، زیپ مورب و کمربند سگک‌دار کمر.',
    fullDescription:
      'Taksim Biker انتخابی جسورانه برای تکمیل استایل‌های شب و پاییزی است که روی پیراهن ساتن یا با شلوار جین واید جلوه‌ای متمایز ایجاد می‌کند. (مشخصات نمونه)',
    variants: [
      {
        id: 'biker-black-s',
        label: 'مشکی کلاسیک · سایز S',
        colorName: 'مشکی کلاسیک',
        colorHex: '#231c20',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S (۳۶ - ۳۸)',
        price: 3890000,
        originalPrice: 4350000,
        stock: 9,
        image: leatherJacketSvg,
      },
      {
        id: 'biker-black-m',
        label: 'مشکی کلاسیک · سایز M',
        colorName: 'مشکی کلاسیک',
        colorHex: '#231c20',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۸ - ۴۰)',
        price: 3890000,
        stock: 5,
        image: leatherJacketSvg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم مصنوعی منعطف با آستر ساتن هم‌رنگ' },
      { label: 'یراق و زیپ', value: 'زیپ مورب و دکمه‌های فشاری فلزی' },
      { label: 'فرم تن‌خور', value: 'کراپ خوش‌فرم روی استخوان کمر' },
    ],
    faqs: [
      {
        question: 'چطور از کت چرم مصنوعی نگهداری کنیم؟',
        answer: 'از آویز پهن استفاده کنید و برای تمیزکردن تنها از دستمال مرطوب نرم بدون الکل بهره ببرید.',
      },
    ],
  },
  {
    id: 'elarriis-pleated-mini-skirt',
    title: 'دامن کوتاه پیلی‌دار الاریس مدل Kadikoy Preppy',
    englishModel: 'Elarriis Kadikoy Pleated Skirt',
    brandName: 'Elarriis',
    categoryId: 'bottoms',
    categoryLabel: 'جین، بگ و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'دامن پیلی‌دار دخترانه با کمر پهن، شورتک داخلی مخفی و برش ترند کالج‌استایل.',
    fullDescription:
      'مدل Kadikoy Preppy با پیلی‌های مرتب و شورتک داخلی راحت، یک گزینه محبوب برای استایل‌های جوان‌پسند و ست‌شدن با بافت کراپ یا کت بلیزر است. (نمونه نمایشی)',
    variants: [
      {
        id: 'skirt-charcoal-36',
        label: 'ذغالی دودی · سایز ۳۶',
        colorName: 'ذغالی دودی',
        colorHex: '#33262e',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۶ (S)',
        price: 1580000,
        stock: 13,
        image: pleatedSkirtSvg,
      },
      {
        id: 'skirt-rose-38',
        label: 'زرشکی تیره · سایز ۳۸',
        colorName: 'زرشکی تیره',
        colorHex: '#701a3c',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز ۳۸ (M)',
        price: 1580000,
        stock: 7,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ ترک با ایستایی پیلی ثابت و شورتک داخلی' },
      { label: 'قد دامن', value: '۴۱ سانتی‌متر' },
      { label: 'بسته شدن', value: 'زیپ مخفی بغل با سگک تزئینی کمر' },
    ],
    faqs: [
      {
        question: 'آیا دامن آستر یا شورتک داخلی دارد؟',
        answer: 'بله، این مدل نمونه دارای شورتک داخلی هم‌جنس برای راحتی کامل هنگام حرکت است.',
      },
    ],
  },
  {
    id: 'elarriis-silk-scarf-set',
    title: 'ست شال ساتن ابریشمی و عینک الاریس مدل Bebek Chic',
    englishModel: 'Elarriis Bebek Scarf & Eyewear Set',
    brandName: 'Elarriis',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    shortDescription:
      'پکیج اکسسوری شامل شال ساتن صورتی ملایم و عینک آفتابی کَت‌آی با فریم مشکی مینیمال.',
    fullDescription:
      'ست Bebek Chic برای تکمیل استایل‌های بهاری و تابستانی آماده شده و بدون نیاز به انتخاب سایز، به‌صورت مستقیم به سبد خرید اضافه می‌شود. (نمونه نمایشی)',
    variants: [
      {
        id: 'bebek-std',
        label: 'پکیج استاندارد صورتی و مشکی',
        colorName: 'صورتی و مشکی',
        colorHex: '#f7c3df',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'شال ساتن + عینک کَت‌آی',
        price: 1390000,
        originalPrice: 1650000,
        stock: 20,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس شال (نمونه)', value: 'ساتن ابریشمی سبک ابعاد ۱۸۰ × ۷۰ سانتی‌متر' },
      { label: 'عینک همراه', value: 'فریم استات مشکی مدل Cat-Eye با کاور پارچه‌ای' },
      { label: 'کاربرد', value: 'تکمیل استایل روزمره و هدیه شیک' },
    ],
    faqs: [
      {
        question: 'آیا اقلام این ست به‌صورت تکی هم عرضه می‌شوند؟',
        answer: 'در این پیش‌نمایش، محصول به‌صورت ست دوتایی هماهنگ ارائه شده است.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
