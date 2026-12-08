import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Cormorant_Garamond,
  Manrope,
  Plus_Jakarta_Sans,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ChatbotLoader } from "@/components/chat/chatbot-loader";
import { ColorSwitcher } from "@/components/ui/color-switcher";
import { CommandPalette } from "@/components/search/command-palette";
import { SearchHighlight } from "@/components/search/search-highlight";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
      className={`${jakarta.variable} ${cormorant.variable} ${sourceSerif.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        {/* Apply the saved palette and contrast preference before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var d=document.documentElement;var t=localStorage.getItem('uos-theme');var customs=[];try{customs=JSON.parse(localStorage.getItem('uos-custom-themes')||'[]')}catch(e){}var found=null;for(var i=0;i<customs.length;i++){if(customs[i]&&customs[i].id===t){found=customs[i];break}}if(found){d.removeAttribute('data-theme');var v=found.vars;d.style.setProperty('--brand',v.brand);d.style.setProperty('--brand-hover',v.brandHover);d.style.setProperty('--brand-deep',v.brandDeep);d.style.setProperty('--brand-tint',v.brandTint);d.style.setProperty('--green',v.green);d.style.setProperty('--green-2',v.green2);d.style.setProperty('--green-light',v.greenLight);d.style.setProperty('--gold',v.gold)}else if(t){d.setAttribute('data-theme',t)}var m=new Date();if(m.getMonth()+1===8&&m.getDate()===14){d.setAttribute('data-theme','pakistan-day')}if(localStorage.getItem('uos-high-contrast')==='true'){d.classList.add('high-contrast')}}catch(e){}",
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
          <ChatbotLoader />
          <ColorSwitcher />
          <CommandPalette />
          {/* useSearchParams needs a Suspense boundary on prerendered routes */}
          <Suspense fallback={null}>
            <SearchHighlight />
          </Suspense>
        </LanguageProvider>
      </body>
    </html>
  );
}