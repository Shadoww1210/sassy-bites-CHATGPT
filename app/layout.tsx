import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter } from "./site";
export const metadata: Metadata = { title: "The Tiwari Store | Pizza, made unforgettable", description: "Freshly baked pizzas, loaded sides and chilled drinks in Raipur, Chhattisgarh." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}