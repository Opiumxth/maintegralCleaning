export const BUSINESS_NAME = 'Maintegral Cleaning LLC';

export const OFFICE_PHONE_DISPLAY = '+1 (407) 219-2753';
export const OFFICE_PHONE_TEL = '+14072192753';

export const WHATSAPP_PHONE_DISPLAY = '+1 (407) 801-2024';
export const WHATSAPP_DIGITS = '14078012024';

export const EMAIL = 'maintegralcleaning1@gmail.com';

export const ADDRESS_LINE1 = '390 N. Orange Avenue, Suite 2300';
export const ADDRESS_LINE2 = 'Orlando, FL 32801';
export const ADDRESS_FULL = `${ADDRESS_LINE1}, ${ADDRESS_LINE2}`;

export const INSTAGRAM_URL = 'https://www.instagram.com/maintegralcleaning';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61556122370764';
export const TIKTOK_URL = 'https://www.tiktok.com/@maintegral.cleaning';

const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Maintegral Cleaning, I'd like to request a quote for commercial cleaning services.";

export function getWhatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_FULL)}&output=embed`;
export const MAPS_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_FULL)}`;

export const ORLANDO_AREAS = [
  'Orlando',
  'Kissimmee',
  'Winter Park',
  'Lake Nona',
  'Altamonte Springs',
  'Oviedo',
  'Sanford',
  'Apopka',
];

export const TAMPA_AREAS = ['Tampa', 'Brandon', 'St. Petersburg', 'Clearwater', 'Riverview', 'Wesley Chapel', 'Largo'];
