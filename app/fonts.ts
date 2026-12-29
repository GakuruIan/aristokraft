import { DM_Sans, Lexend } from "next/font/google";

export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  preload: false,
  subsets: ["latin"],
});

export const lexend = Lexend({
  variable: "--font-lexend",
  preload: false,
  subsets: ["latin"],
});
