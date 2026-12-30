import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Engineering Cloud | Civil & Structural Tools",
  description: "A practical digital workspace for civil and structural engineering tools and resources."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
