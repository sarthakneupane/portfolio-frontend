import type { Metadata, Viewport } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { getSite } from "@/lib/api";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["600", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["300", "400", "500"] });


export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSite();
  // Browser-tab icon: the About-page portrait from the backend (falls back to public/favicon.ico when absent).
  const iconSrc = [site.aboutImage.src, site.portrait.src].find((src): src is string => !!src && /^https?:\/\//i.test(src));
  return {
    metadataBase: new URL(site.url),
    icons: iconSrc ? { icon: [{ url: iconSrc }], shortcut: iconSrc, apple: iconSrc } : { icon: "/favicon.ico" },
    title: { default: site.title, template: `%s — ${site.name}` },
    description: site.description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: site.title,
      description: site.description,
      url: "/",
    },
    twitter: { card: "summary_large_image", title: site.title, description: site.description },
  };
}

export const viewport: Viewport = { themeColor: "#0f0f0f" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { site, navLinks, copy } = await getSite();
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <Navbar shortName={site.shortName} name={site.name} links={navLinks} cta={copy.nav.cta} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <Cursor />
        </MotionProvider>
      </body>
    </html>
  );
}
