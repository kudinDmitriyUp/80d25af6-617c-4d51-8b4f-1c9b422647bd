import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Sweet Delights Bakery - Freshly Baked Goods & Custom Cakes',
  description: 'Indulge in artisanal breads, delectable pastries, and custom-designed cakes from Sweet Delights Bakery. Crafted with love and the finest ingredients.',
  keywords: ["bakery, artisan bread, pastries, custom cakes, gourmet desserts, local bakery, fresh baked goods"],
  openGraph: {
    "title": "Sweet Delights Bakery - Freshly Baked Goods & Custom Cakes",
    "description": "Indulge in artisanal breads, delectable pastries, and custom-designed cakes from Sweet Delights Bakery. Crafted with love and the finest ingredients.",
    "url": "https://www.sweetdelightsbakery.com",
    "siteName": "Sweet Delights Bakery",
    "images": [
      {
        "url": "https://pixabay.com/get/gbc7ed828a95ea431c165cf7b89c3104344bb540fbb5e884ed1d71ccbfaad154bbf1a8678d36fc6a6c393cbdb0c879f08a82fe3800b08b772b7ac55a180c65097_1280.jpg",
        "alt": "Assortment of fresh baked goods"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Sweet Delights Bakery - Freshly Baked Goods & Custom Cakes",
    "description": "Indulge in artisanal breads, delectable pastries, and custom-designed cakes from Sweet Delights Bakery. Crafted with love and the finest ingredients.",
    "images": [
      "https://pixabay.com/get/gbc7ed828a95ea431c165cf7b89c3104344bb540fbb5e884ed1d71ccbfaad154bbf1a8678d36fc6a6c393cbdb0c879f08a82fe3800b08b772b7ac55a180c65097_1280.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
