import type { Metadata } from "next";
import { dmSans, lexend } from "./fonts";
import Navbar from "./components/navbar";
import LoadingCounter from "./components/loading-counter";
import Footer from "./components/footer";
import "./globals.css";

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
      <body className="flex min-h-full flex-col [@media(scripting:enabled)]:has-[.loading-screen]:overflow-hidden has-[#route-pending]:[&>header]:hidden has-[#route-pending]:[&>footer]:hidden font-sans text-base [&_h1]:font-heading [&_h2]:font-heading [&_h3]:font-heading [&_h4]:font-heading [&_h5]:font-heading [&_h6]:font-heading">
        <LoadingCounter />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
