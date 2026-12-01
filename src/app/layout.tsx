import type { Metadata } from "next";
import { Roboto, Rubik } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LanguageProvider } from "@/components/providers/language-provider";
import { Chatbot } from "@/components/chat/chatbot";
import { ColorSwitcher } from "@/components/ui/color-switcher";

const roboto = Roboto({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://uswat.edu.pk"
  ),
  title: "University of Swat | Aspiring for Quality Education with Relevance",
  description:
    "University of Swat was established in 2010 with the aim to impart quality and relevant education. 22 teaching departments, 49 academic programs, 2 sub-campuses.",
  openGraph: {
    title: "University of Swat",
    description: "Aspiring for Quality Education with Relevance",
    siteName: "University of Swat",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="heritage"
      // The inline script above sets the palette and `high-contrast` before
      // hydration, so the client attributes intentionally differ from SSR.
      suppressHydrationWarning
      className={`${roboto.variable} ${rubik.variable} h-full antialiased`}
    >
      <head>
        {/* Apply the saved palette and contrast preference before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement;var t=localStorage.getItem('uos-theme');if(t){d.setAttribute('data-theme',t)}if(localStorage.getItem('uos-high-contrast')==='true'){d.classList.add('high-contrast')}}catch(e){}",
          }}
        />
        <link rel="preconnect" href="https://uswat.edu.pk" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://uswat.edu.pk" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-charcoal">
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Chatbot />
          <ColorSwitcher />
        </LanguageProvider>
      </body>
    </html>
  );
}