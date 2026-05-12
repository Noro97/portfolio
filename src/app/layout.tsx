import type { Metadata, Viewport } from 'next';
import { caveat, instrumentSerif, inter, jetbrainsMono } from './fonts';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://maya.studio';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Maya Okafor — Independent product & motion designer',
    template: '%s · Maya Okafor',
  },
  description:
    'Portfolio of Maya Okafor — independent product and motion designer crafting brand systems, interfaces, and motion for ambitious teams. Brooklyn, NY.',
  keywords: [
    'product designer',
    'motion designer',
    'brand designer',
    'design portfolio',
    'Brooklyn',
    'independent designer',
  ],
  authors: [{ name: 'Maya Okafor' }],
  creator: 'Maya Okafor',
  openGraph: {
    title: 'Maya Okafor — Independent product & motion designer',
    description:
      'Portfolio of Maya Okafor — independent product and motion designer crafting brand systems, interfaces, and motion for ambitious teams.',
    url: siteUrl,
    siteName: 'Maya Okafor',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maya Okafor — Independent product & motion designer',
    description:
      'Brand systems, interfaces, and motion for ambitious teams. Brooklyn, NY.',
    creator: '@mayaokafor',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#12d3ad',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
      style={{ ['--accent' as string]: '#12d3ad' } as React.CSSProperties}
    >
      <body>{children}</body>
    </html>
  );
}
