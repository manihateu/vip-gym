import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { CLUB, SCHEDULE } from '@/data/club';
import ModalProvider from '@/components/ModalContext';
import { ScrollProgress } from '@/components/Motion';

//Self-hosted fonts: no Google Fonts fetch at build time (Vercel-safe).
const oswald = localFont({
  src: [
    { path: './fonts/oswald-cyrillic.woff2', weight: '200 700', style: 'normal' },
    { path: './fonts/oswald-latin.woff2', weight: '200 700', style: 'normal' },
  ],
  variable: '--font-oswald',
  display: 'swap',
});

const manrope = localFont({
  src: [
    { path: './fonts/manrope-cyrillic.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/manrope-latin.woff2', weight: '200 800', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://stimul-pereulok-robespera.clients.site'),
  title: 'VIP GYM — клуб силы и дисциплины в Ульяновске | пер. Робеспьера, 9',
  description:
    'VIP GYM в Ульяновске: тренажёрный зал, групповые программы, персональный тренинг, кроссфит, кардио, йога в гамаках, сайкл и финская сауна. Рейтинг 5.0 на Яндекс.Картах.',
  keywords: [
    'VIP GYM Ульяновск',
    'фитнес-клуб Ульяновск',
    'тренажёрный зал Робеспьера 9',
    'сауна Ульяновск',
    'персональный тренинг Ульяновск',
  ],
  openGraph: {
    title: 'VIP GYM — клуб силы и дисциплины в Ульяновске',
    description: CLUB.description,
    type: 'website',
    locale: 'ru_RU',
    siteName: 'VIP GYM',
    images: ['images/gallery/vip-gym-12.webp'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#08080A',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HealthClub',
  name: CLUB.name,
  description: CLUB.description,
  telephone: CLUB.tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'переулок Робеспьера, 9',
    addressLocality: 'Ульяновск',
    addressRegion: 'Ульяновская область',
    addressCountry: 'RU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: CLUB.coords.lat,
    longitude: CLUB.coords.lon,
  },
  openingHoursSpecification: SCHEDULE.map((s) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${s.schemaDay}`,
    opens: `${String(s.open).padStart(2, '0')}:00`,
    closes: `${String(s.close).padStart(2, '0')}:00`,
  })),
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: String(CLUB.reviewCount),
    bestRating: '5',
  },
  sameAs: [CLUB.vk, CLUB.telegram, CLUB.yandexMaps],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${oswald.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-paper antialiased selection:bg-gold selection:text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ScrollProgress />
        <ModalProvider>{children}</ModalProvider>
      </body>
    </html>
  );
}
