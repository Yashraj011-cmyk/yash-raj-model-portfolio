import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash Raj — The Model | The Art of Presence",
  description: "The model portfolio of Yash Raj. India. The art of presence.",
  applicationName: "Yash Raj — The Model",
  keywords: ["Yash Raj", "model portfolio", "fashion model", "India", "casting portfolio"],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Yash Raj — The Model",
    description: "The art of presence. An evolving model portfolio by Yash Raj.",
    type: "website",
    siteName: "Yash Raj — The Model",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Yash Raj — The Model",
    description: "The art of presence. An evolving model portfolio by Yash Raj.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
