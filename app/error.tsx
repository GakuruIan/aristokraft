"use client";

import { RotateCcw } from "lucide";
import { ActionButton } from "./components/action-link";
import Image from "next/image";
import ErrorPage from "./components/error-page";

export default function PageError({ retry }: { retry: () => void }) {
  return (
    <ErrorPage
      label="Oops!"
      heading={<>Something went <strong className="font-bold">wrong.</strong></>}
      illustration={
        <div className="self-end overflow-hidden sm:-translate-x-[7%]">
          <Image
            src="/thinking.webp"
            width={500}
            height={682}
            alt=""
            unoptimized
            loading="eager"
            className="mx-auto -mb-[10%] sm:-mb-[12%] h-auto w-[min(65%,17rem)] sm:w-[min(100%,65svh,29rem)]"
          />
        </div>
      }
    >
      <ActionButton onClick={() => retry()} icon={RotateCcw} variant="outline">Try again</ActionButton>
    </ErrorPage>
  );
}
