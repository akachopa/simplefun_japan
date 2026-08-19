import type { Metadata, Viewport } from "next";
import { DM_Sans, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });
const noto = Noto_Sans_JP({ variable: "--font-jp", weight: ["400", "500", "700"], preload: false });

export const metadata: Metadata = {
  title: "Simple Fun Japanese",
  description: "Belajar Bahasa Jepang lewat percakapan nyata, misi singkat, dan AI roleplay.",
  applicationName: "Simple Fun Japanese",
  manifest: "/manifest.json",
  appleWebApp: { capable: true, title: "Simple Fun Japanese", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#c2413b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${dm.variable} ${noto.variable} antialiased`}>
        <StoreProvider>
          <div className="mx-auto min-h-dvh max-w-lg bg-[var(--bg)] shadow-xl shadow-stone-900/5">
            {children}
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
