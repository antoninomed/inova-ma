import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Inova Maranhão | Resultados e ações",
  description: site.description,
  applicationName: site.name,
  icons: { icon: { url: "/brand/refined/favicon.png", type: "image/png", sizes: "192x192" } },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
