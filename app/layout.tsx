import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://digitalmartin.com"),
  title: "Free AI Marketing Consultation | Digital Martin",
  description: "Book a free 1-hour one-to-one AI marketing consultation and receive a customized digital marketing plan in PDF format.",
  openGraph: {
    title: "Free AI Marketing Consultation | Digital Martin",
    description: "Book a free 1-hour one-to-one AI marketing consultation and receive a customized digital marketing plan in PDF format.",
    locale: "en_NP",
    type: "website",
    images: [{ url: "/digital-martin-logo.webp", width: 256, height: 256, alt: "Digital Martin" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
