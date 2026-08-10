import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { ProductModalProvider } from "@/components/ProductModalProvider";
import ProductModal from "@/components/ProductModal";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kathghor — Buy Furniture Online in Bangladesh",
  description:
    "Solid wood sofas, beds, and dining sets made in Dhaka. Free delivery across Dhaka, 3-year warranty on every frame.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <CartProvider>
          <ProductModalProvider>
            <TopBar />
            <Header />
            <MegaNav />
            {children}
            <Footer />
            <FloatingWhatsApp />
            <ProductModal />
          </ProductModalProvider>
        </CartProvider>
      </body>
    </html>
  );
}
