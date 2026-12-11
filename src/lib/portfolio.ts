/**
 * Agency portfolio records, shared by the home page and client pitches.
 * `id` is stable: pitches reference work by id, never by copying the record.
 */
export type Work = {
  id: string;
  name: string;
  href: string;
  about: string;
  image: string;
  fit: 'logo' | 'fill';
  background?: string;
  filter?: string;
};

export const WORK: Work[] = [
  {
    id: 'famous-finds',
    name: 'Famous Finds',
    href: 'https://www.myfamousfinds.com',
    about: 'Online store for authenticated luxury resale.',
    image: 'https://www.myfamousfinds.com/Famous-Finds-Logo.png',
    fit: 'logo',
    background: '#ffffff',
  },
  {
    id: 'a-rich-wines',
    name: 'A Rich Wines',
    href: 'https://www.arichwines.com',
    about: 'Wine brand with an online shop.',
    image:
      'https://images.squarespace-cdn.com/content/v1/66eb05e475bbf851d58ba4b7/84405c9d-6856-44c7-8d7d-5aa2205e1f5f/a+rich+logo.png?format=1500w',
    fit: 'logo',
    background: '#0a0a0a',
  },
  {
    id: 'ape-beverages',
    name: 'Ape Beverages',
    href: 'https://www.drinkape.com',
    about: 'Canned spring water brand and store.',
    image:
      'https://drinkape.com/cdn/shop/files/url.share.image.jpg?v=1706487497',
    fit: 'fill',
  },
  {
    id: 'chef-prep-for-you',
    name: 'Chef Prep For You',
    href: 'https://www.chefprepforyou.com',
    about: 'Private chef service that takes bookings online.',
    image:
      'https://www.chefprepforyou.com/_next/image?url=%2Ffood-photos%2F0203DA92-08DA-4CD5-9F13-169870BBB71B.JPG&w=1200&q=75',
    fit: 'fill',
  },
  {
    id: 'the-skincare-company',
    name: 'The Skincare Company',
    href: 'https://www.theskincarecompany-usa.com',
    about: 'Australian skincare brand launching in the U.S.',
    image:
      'https://theskincarecompany-usa.com/images/products/peptide-lifestyle.webp',
    fit: 'fill',
  },
  {
    id: 'the-third-space',
    name: 'The Third Space',
    href: 'https://www.thethirdspaceatlanta.com/',
    about: 'Chef-led event space in Atlanta.',
    image:
      'https://www.thethirdspaceatlanta.com/assets/images/logo-third-space.png',
    fit: 'logo',
    background: '#0a0a0a',
    filter: 'brightness(0) invert(1)',
  },
];

export function workById(id: string): Work | undefined {
  return WORK.find((work) => work.id === id);
}
