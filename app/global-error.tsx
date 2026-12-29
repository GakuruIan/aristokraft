"use client";

import { Phone, RotateCcw } from "lucide";
import ActionLink, { ActionButton } from "./components/action-link";
import Image from "next/image";
import ErrorPage from "./components/error-page";
import { dmSans, lexend } from "./fonts";
import "./globals.css";

export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${lexend.variable} scheme-only-light antialiased`}>
      <head>
        <title>Site unavailable | AristoKraft</title>
      </head>
      <body className="grid min-h-dvh content-center font-sans text-base [&_h1]:font-heading">
        <ErrorPage
          label="Oops!"
          heading={<>The site is temporarily <strong className="font-bold">unavailable.</strong></>}
          illustrationFirst
          illustration={
            <div className="pointer-events-none flex justify-center overflow-hidden">
              <Image
                src="/global-error.webp"
                width={500}
                height={500}
                alt=""
                unoptimized
                loading="eager"
                className="-mt-[12%] w-[min(128%,28rem)] max-w-none shrink-0 sm:-mt-[17%] sm:w-[156%] sm:translate-x-[8%]"
              />
            </div>
          }
          primaryAction={
            <ActionButton onClick={() => retry()} icon={RotateCcw}>Try again</ActionButton>
          }
        >
          <ActionLink href="tel:+254714096160" icon={Phone} variant="outline">
            Call +254 714 096 160
          </ActionLink>
        </ErrorPage>
      </body>
    </html>
  );
}
