import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Full-Stack Developer | Portfolio",
  description: "Personal portfolio showcasing full-stack web development, database management, and software engineering projects.",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '96x96', type: 'image/x-icon' }
    ],
  },
  metadataBase: new URL('https://swayamvasavada.com'),
  openGraph: {
    title: "Software Developer Portfolio",
    description: "Explore my latest technical projects and software builds.",
    url: 'https://swayamvasavada.com',
    siteName: 'Developer Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/Swayam Photo.jpg',
        width: 1326,
        height: 1200,
        alt: 'Swayam Vasavada, full-stack developer',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen antialiased`}>
        <Navbar />
        {/* We will add the <Navbar /> here later */}
        {children}
      </body>
    </html>
  );
}