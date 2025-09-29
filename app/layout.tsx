import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bemnet Aschalew — Portfolio",
  description: "AI engineer portfolio.",
  openGraph: {
    title: "Bemnet Aschalew — Portfolio",
    description:
      "Software engineer portfolio built with Next.js, Tailwind, and Framer Motion.",
    type: "website",
    url: "https://example.com",
  },
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
