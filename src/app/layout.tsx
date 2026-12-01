import type { Metadata } from "next";
import { Raleway, Open_Sans } from "next/font/google";
import { ChangeThemeProvider } from "@/store/context";
import { UIProvider } from "@/store/context/ui/UIContext";
import { getSiteUrlObjectOrThrow } from "@/shared/config/site-url";
import "./globals.scss";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-raleway",
});
const open_sans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-open-sans",
});

const siteUrl = getSiteUrlObjectOrThrow();
const ogImage = "/images/portfolio/joan-cochachi-og.png";
const defaultTitle = "Joan Cochachi | Full Stack & WordPress Developer";
const defaultDescription =
  "Desarrollador Full Stack especializado en PHP y WordPress, con experiencia en Laravel, React, APIs REST, SQL Server y comercio electrónico.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: defaultTitle,
  description: defaultDescription,
  authors: [{ name: "Joan Cochachi" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    title: "Joan Cochachi — Full Stack & WordPress Developer",
    description: defaultDescription,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Joan Cochachi — Full Stack & WordPress Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${raleway.variable} ${open_sans.variable}`}>
        <UIProvider>
          <ChangeThemeProvider>{children}</ChangeThemeProvider>
        </UIProvider>
      </body>
    </html>
  );
}
