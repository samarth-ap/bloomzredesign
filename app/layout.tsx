import type { Metadata } from "next";
import { Quicksand, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bloomz — All School-Home Communication, in One Place",
  description:
    "Bloomz is the award-winning unified communication platform trusted by 30,000+ schools. Immersive translation in 250+ languages, AI-powered messaging, PBIS tools, and more.",
  keywords:
    "school communication, parent teacher communication, school app, bloomz, PBIS, SEL, translation, AI messaging, district communication",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${montserrat.variable} ${playfair.variable}`}
    >
      <body className="font-montserrat bg-white text-gray-800 antialiased">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
