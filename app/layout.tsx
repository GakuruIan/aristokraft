import type { Metadata } from "next";
import { DM_Sans, Lexend } from "next/font/google";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  preload: false,
  subsets: ["latin"],
});

const lexend = Lexend({
  variable: "--font-lexend",
  preload: false,
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AristoKraft | General Construction in Kenya",
  description: "Plan a construction project in Kenya with AristoKraft’s project checklist and answers about drawings, site visits and quotes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${lexend.variable} h-full scheme-only-light antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-base [&_h1]:font-heading [&_h2]:font-heading [&_h3]:font-heading [&_h4]:font-heading [&_h5]:font-heading [&_h6]:font-heading">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
