import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'InfoSphere – Knowledge & Records Management',
  description:
    'Professional information lifecycle management, records governance, and knowledge organization solutions for modern organizations.',
  keywords: [
    'information management',
    'records management',
    'knowledge organization',
    'digital preservation',
    'metadata',
    'taxonomy',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className='antialiased min-h-screen flex flex-col'>
        <Header />
        <main className='flex-1'>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
