import type { Metadata } from "next";

const siteUrl = "https://kathghor.vercel.app";

export const HomeMetadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Kathghor — Premium Furniture in Bangladesh",
    template: "%s | Kathghor",
  },

  description:
    "Shop premium solid wood sofas, beds, dining tables, wardrobes, and custom furniture in Bangladesh. Quality furniture made in Dhaka with reliable delivery and warranty.",

  keywords: [
    "furniture Bangladesh",
    "furniture shop Bangladesh",
    "buy furniture online Bangladesh",
    "furniture Dhaka",
    "wooden furniture Bangladesh",
    "solid wood furniture",
    "sofa Bangladesh",
    "bed Bangladesh",
    "dining table Bangladesh",
    "wardrobe Bangladesh",
    "custom furniture Bangladesh",
    "home furniture Bangladesh",
    "Kathghor",
  ],

  authors: [
    {
      name: "Kathghor",
      url: siteUrl,
    },
  ],

  creator: "Kathghor",
  publisher: "Kathghor",

  applicationName: "Kathghor",

  category: "Furniture & Home Decor",

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    type: "website",
    locale: "en_BD",
    url: siteUrl,
    siteName: "Kathghor",

    title: "Kathghor — Premium Furniture in Bangladesh",

    description:
      "Shop premium solid wood sofas, beds, dining tables, wardrobes, and custom furniture in Bangladesh.",

    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Kathghor — Furniture in Bangladesh",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Kathghor — Premium Furniture in Bangladesh",

    description:
      "Premium furniture made in Dhaka. Shop sofas, beds, dining tables, wardrobes, and custom furniture.",

    images: ["/logo.png"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  verification: {
    // Add these after verifying your website.
    // google: "your-google-verification-code",
    // bing: "your-bing-verification-code",
  },
};