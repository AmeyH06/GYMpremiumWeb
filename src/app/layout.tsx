import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['100', '200', '300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'AntiGravity Fitness | Transform Your Body. Elevate Your Life.',
  description:
    'Elite fitness training, world-class equipment, and personalized programs. Join Mumbai\'s top-rated luxury gym and start your transformation today.',
  keywords:
    'luxury gym, personal training, fitness, muscle gain, fat loss, Mumbai gym, premium fitness',
  openGraph: {
    title: 'AntiGravity Fitness',
    description: 'Transform Your Body. Elevate Your Life.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Gym',
              name: 'AntiGravity Fitness',
              description:
                'Premium fitness facility offering personal training, group classes, and nutrition coaching.',
              telephone: '+91-9867234716',
              priceRange: '₹₹₹',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Mumbai',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
              },
              openingHours: ['Mo-Sa 05:00-23:00', 'Su 07:00-21:00'],
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                reviewCount: '5000',
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
