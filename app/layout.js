import './globals.css';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import UserLayoutWrapper from './components/UserLayoutWrapper';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Singair Mobile Zone — Official Smartphones & Mobile Accessories Store in Bangladesh',
  description: 'Welcome to Singair Mobile Zone — Shop the latest Samsung Galaxy, Honor, Apple iPhone, Xiaomi smartphones, earbuds, smartwatches, fast chargers, and power banks.',
  keywords: 'Singair Mobile Zone, Samsung Galaxy S25 Ultra, Honor Magic6 Pro, Honor 200 Pro, iPhone 15 Pro Max, Smartphone Bangladesh, Mobile Accessories',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0',
  icons: {
    icon: '/singair-mobile-zone-logo.png',
    apple: '/singair-mobile-zone-logo.png',
  },
  openGraph: {
    title: 'Singair Mobile Zone — Official Smartphones & Accessories Store',
    description: 'Latest Samsung, Honor, Apple, and Xiaomi smartphones & mobile accessories at the best price in Bangladesh.',
    type: 'website',
    locale: 'en_US',
    images: ['/singair-mobile-zone-logo.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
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
