import type { Metadata } from "next";
import { DM_Mono, Space_Grotesk } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  : "https://www.muhaiminardhi.my.id/";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhaimin Ardhi — UI/UX Designer & Web Developer",
    template: "%s | Muhaimin Ardhi",
  },
  description: "Portofolio Muhaimin Ardhi: UI/UX designer dan web developer yang membangun produk digital modern, aksesibel, dan berkinerja tinggi.",
  keywords: ["Muhaimin Ardhi", "UI/UX Designer", "Web Developer", "Portfolio", "Frontend Developer", "Indonesia"],
  authors: [{ name: "Muhaimin Ardhi" }],
  creator: "Muhaimin Ardhi",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    title: "Muhaimin Ardhi — UI/UX Designer & Web Developer",
    description: "Lihat project, prinsip rekayasa, dan eksperimen desain Muhaimin Ardhi.",
    siteName: "Muhaimin Ardhi Portfolio",
    images: [
      {
        url: "/images/profil.webp",
        width: 108,
        height: 108,
        alt: "Foto profil Muhaimin Ardhi",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Muhaimin Ardhi — UI/UX Designer & Web Developer",
    description: "Portofolio project dan karya digital Muhaimin Ardhi.",
    images: ["/images/profil.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhaimin Ardhi",
    url: siteUrl,
    image: `${siteUrl}/images/profil.webp`,
    jobTitle: ["UI/UX Designer", "Web Developer"],
    sameAs: [
      "https://github.com/mhmnardh",
      "https://linkedin.com/in/mhmnardh",
      "https://instagram.com/mhmnardh",
    ],
  };

  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <body>
        <a className="skip-link" href="#main-content">
          Lewati ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
