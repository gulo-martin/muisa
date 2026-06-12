import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto } from "next/font/google";
// import { Analytics } from '@vercel/analytics/next';
import "./globals.css";
import FAQ from "./components/FAQ";
import Header from "./components/Header";



export const metadata: Metadata = {
  title: "muisa",
  description: "Mzuzu university ICT community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`  h-full `}
    >
      <body className="min-h-full flex flex-col relative w-full">
        <Header/>
        {children}
        <FAQ/>
        {/* <Analytics /> */}
      </body>
    </html>
  );
}
