import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aesha-kantipur-website.example"),
  title: "Kantipur Eats | Local Fast Food Favorites in Patan",
  description:
    "Kantipur Eats serves naan, keema naan, biryani, tandoori chicken, pizza momo, and bold local fast-food favorites in Patan.",
  openGraph: {
    title: "Kantipur Eats",
    description:
      "A Patan food stop for naan, biryani, tandoori chicken, pizza momo, and fast local bites with strong foodie appeal.",
    url: "https://aesha-kantipur-website.example",
    siteName: "Kantipur Eats",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kantipur Eats",
    description:
      "Naan, biryani, grills, pizza momo, and local fast-food favorites in Patan for hungry families and foodies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${fraunces.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
