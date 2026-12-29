import type { Metadata } from "next";
import "./globals.css";
import EditorialCursor from "@/components/EditorialCursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://yashraj011-cmyk.github.io/yash-raj-model-portfolio/"),
  title: "Yash Raj — The Model | Beyond the Frame",
  description: "Yash Raj — model, performer and creative personality. Explore selected fashion portraits, music films, movement and creative work.",
  applicationName: "Yash Raj — Beyond the Frame",
  keywords: ["Yash Raj", "model portfolio", "fashion model", "performer", "India", "casting portfolio"],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Yash Raj — The Model | Beyond the Frame",
    description: "Selected images, music films and creative work by Yash Raj.",
    type: "website",
    siteName: "Yash Raj — The Model",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Yash Raj — Beyond the Frame",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Raj — The Model | Beyond the Frame",
    description: "Selected images, music films and creative work by Yash Raj.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}<EditorialCursor /></body>
    </html>
  );
}
