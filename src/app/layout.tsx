import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Opulence Ecommerce',
  description: 'Luxury Ecommerce System - China & Dar Stores, Wholesale & Retail',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Optional: Add Favicon or external fonts here */}
      </head>
      <body className="bg-background text-foreground font-sans transition-colors duration-300">
        {/* Optional: Global navbar could go here */}
        {children}

        {/* Optional: Global footer could go here */}
      </body>
    </html>
  );
}
