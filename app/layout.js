import './globals.css';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import UserLayoutWrapper from './components/UserLayoutWrapper';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Singair Mobile Zone (সিঙ্গাইর মোবাইল জোন) — স্মার্টফোন ও মোবাইল এক্সেসরিজের বিশ্বস্ত শপ',
  description: 'Singair Mobile Zone-এ স্বাগতম — অফিশিয়াল স্মার্টফোন, বাটন ফোন, ইয়ারবাডস, স্মার্টওয়াচ, অরিজিনাল ফাস্ট চার্জার, পাওয়ার ব্যাংক ও সকল মোবাইল এক্সেসরিজের বিশ্বস্ত অনলাইন শপ।',
  keywords: 'Singair Mobile Zone, সিঙ্গাইর মোবাইল জোন, smartphone, iphone, samsung, xiaomi, earbuds, smartwatch, charger, power bank, mobile accessories, বাংলাদেশ',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0',
  icons: {
    icon: '/singair-mobile-zone-logo.png',
    apple: '/singair-mobile-zone-logo.png',
  },
  openGraph: {
    title: 'Singair Mobile Zone — স্মার্টফোন ও মোবাইল এক্সেসরিজের বিশ্বস্ত ঠিকানা',
    description: 'স্মার্টফোন থেকে চার্জার, ইয়ারবাডস থেকে পাওয়ার ব্যাংক—আপনার পছন্দের সব মোবাইল পণ্য এক ঠিকানায়।',
    type: 'website',
    locale: 'bn_BD',
    images: ['/singair-mobile-zone-logo.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ backgroundColor: '#F2F4F8', color: '#111111' }}>
        <AuthProvider>
          <CartProvider>
            <UserLayoutWrapper>
              <main className="min-h-screen">
                {children}
              </main>
            </UserLayoutWrapper>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
