import Image from "next/image";
import type { ReactNode } from "react";

type BannerProps = {
  id: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  centerImage?: boolean;
  heading: string;
  highlight: string;
  edgeColor: "bg-white" | "bg-surface-soft";
  introduction: string;
  children?: ReactNode;
};

export default function PageBanner({ id, image, mobileImage, imageAlt, centerImage, heading, highlight, edgeColor, introduction, children }: BannerProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative isolate grid min-h-[33.5rem] items-center bg-primary pt-16 text-white min-[22.3125rem]:min-h-[30.375rem] min-[23rem]:max-[23.4375rem]:min-h-[35.375rem] min-[23rem]:min-h-[33.375rem] min-[26.75rem]:min-h-[29.625rem] md:min-h-[31.5rem] lg:min-h-[35.375rem] 2xl:min-h-[38.375rem]">
      {mobileImage && (
        <link rel="preload" as="image" href={mobileImage} media="(max-width: 767px)" type="image/avif" fetchPriority="high" />
      )}
      <picture className="contents">
        {mobileImage && <source media="(max-width: 767px)" type="image/avif" srcSet={mobileImage} />}
        <Image src={image} alt={imageAlt} fill preload={!mobileImage} loading={mobileImage ? "eager" : undefined} fetchPriority="high" sizes="100vw" className={`-z-30 object-cover ${centerImage ? "object-center" : "object-[68%_top] md:object-top"}`} />
      </picture>
      <div className="absolute inset-0 -z-10 bg-banner-overlay/75 md:bg-transparent md:bg-linear-to-r md:from-banner-overlay/85 md:via-banner-overlay/55 md:via-50% md:to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-36 bg-linear-to-b from-primary/65 to-transparent" />
      <div className="mx-auto w-[92%] max-w-6xl pt-10 pb-14">
        <h1 id={`${id}-title`} className="text-[min(10.5vw,3rem)] leading-[1.08] font-medium tracking-tight text-balance md:text-6xl lg:text-7xl">
          {heading}{" "}
          <span className="block text-secondary">{highlight}</span>
        </h1>
        <p className="mt-6 max-w-md leading-8">{introduction}</p>
        {children && <div className="mt-8 flex flex-wrap gap-2 sm:gap-3 max-sm:[&>a]:gap-2 max-sm:[&>a]:pl-3 max-sm:[&>a]:text-sm max-sm:[&>a>span]:size-8">{children}</div>}
      </div>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-6 sm:h-9 lg:h-11 mask-[url(/banner-brush-edge-mask-mobile.webp)] md:mask-[url(/banner-brush-edge-mask.png)] mask-size-[100%_100%] ${edgeColor}`} />
    </section>
  );
}
