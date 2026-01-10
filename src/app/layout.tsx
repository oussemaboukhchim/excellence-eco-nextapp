import { Outfit } from 'next/font/google';
import { METADATA } from '../constants';

import "./globals.css";

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
  adjustFontFallback: true, 
  preload: true
});

export const metadata = METADATA ;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={outfit.variable}>
      <head>
      </head>
      <body className={`${outfit.className} antialiased text-slate-900 bg-white`}>
        {/*<Header />*/}
        <main>{children}</main>
        {/* <Footer /> */}
        {/* <ChatBot /> */}
      </body>
    </html>
  );
}
