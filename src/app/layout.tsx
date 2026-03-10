import type { Metadata } from "next";
import { Lexend, Merriweather } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "World Mission High School | Transforming Lives Through Education",
  description: "World Mission High School (WMHS) - A premier institution dedicated to academic excellence, spiritual growth, and community impact. Discover our TVET programs, admissions, and more.",
  keywords: ["World Mission High School", "WMHS", "education", "TVET", "Rwanda", "secondary school", "Christian education"],
  openGraph: {
    title: "World Mission High School",
    description: "Transforming Lives Through Education",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className={`${lexend.variable} ${merriweather.variable} font-sans antialiased bg-[#f6f6f8]`}>
        {children}
      </body>
    </html>
  );
}
