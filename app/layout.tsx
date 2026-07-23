import './globals.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { LanguageProvider } from '@/lib/i18n/LanguageProvider';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'GramConnect - Digital Village Portal',
  description: 'Connecting Villagers with Digital Government Services',
  manifest: '/manifest.json',
  themeColor: '#0d7c4d',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'GramConnect',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: 'GramConnect - Digital Village Portal',
    description: 'Connecting Villagers with Digital Government Services',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
      },
    ],
  },
};

export const viewport = {
  themeColor: '#0d7c4d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
