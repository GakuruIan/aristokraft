"use client";

import Image from "next/image";
import { ArrowDown, ChevronLeft, ChevronRight, Expand, X } from "lucide";
import { useRef, useState } from "react";
import { ActionButton } from "../components/action-link";
import Icon from "../components/lucide-icon";
import type { Photo } from "./data";

const batchSize = 6;
const control = "grid size-11 cursor-pointer place-items-center rounded-full bg-primary text-white focus-visible:outline-offset-4";

type GalleryPhoto = Photo & { category?: string };

export default function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [category, setCategory] = useState("");
  const categories = [...new Set(photos.flatMap(photo => photo.category ? [photo.category] : []))].sort();
  const filtered = category ? photos.filter(photo => photo.category === category) : photos;

  return (
    <>
      {categories.length > 0 && (
        <div role="group" aria-label="Filter specialised work" className="mt-7 flex flex-wrap gap-2">
          {["", ...categories].map(name => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}
              className="min-h-11 cursor-pointer rounded-full border border-primary/20 px-4 py-2 font-medium hover:border-primary focus-visible:outline-offset-4 aria-pressed:bg-primary aria-pressed:text-white">
              {name || "All"}
            </button>
          ))}
        </div>
      )}
      <PhotoGrid key={category} photos={filtered} />
    </>
  );
}

function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [limit, setLimit] = useState(batchSize);
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = photos.slice(0, limit);
  const active = index === null ? null : photos[index];

  function step(delta: number) {
    setIndex(current => current === null ? null : (current + delta + photos.length) % photos.length);
  }

  return (
    <>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {visible.map((photo, position) => (
          <button key={photo.id} type="button" aria-label={`Enlarge photo — ${photo.alt}`}
            onClick={() => { setIndex(position); dialog.current?.showModal(); }}
            className="group relative aspect-4/3 cursor-zoom-in overflow-hidden rounded-xl bg-slate-100 focus-visible:outline-offset-4">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 371px, (min-width: 1024px) 30vw, 45vw"
              className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
            <span className="absolute right-3 bottom-3 rounded-full bg-primary/80 p-2 text-white"><Icon icon={Expand} size={16} /></span>
          </button>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <span aria-live="polite" className="text-sm text-neutral-600">{visible.length} of {photos.length} photos</span>
        {limit < photos.length && (
          <ActionButton icon={ArrowDown} onClick={() => setLimit(limit + batchSize)}>Load more photos</ActionButton>
        )}
      </div>
      <dialog ref={dialog} aria-label="Photo viewer" onClose={() => setIndex(null)}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
        className="m-auto w-[94%] max-w-5xl rounded-xl bg-white p-3 text-primary backdrop:bg-black/80 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span aria-live="polite">{(index ?? 0) + 1} / {photos.length}</span>
          <button type="button" aria-label="Close photo" className={control} onClick={() => dialog.current?.close()}><Icon icon={X} size={20} /></button>
        </div>
        {active && (
          <div className="relative h-[60dvh]">
            <Image key={active.id} src={active.src} alt={active.alt} fill loading="eager" sizes="(min-width: 1100px) 984px, 94vw" className="object-contain" />
          </div>
        )}
        <div className="mt-3 flex items-center justify-between gap-3">
          {photos.length > 1 && <button type="button" className={control + " shrink-0"} aria-label="Previous photo" onClick={() => step(-1)}><Icon icon={ChevronLeft} size={20} /></button>}
          <p className="text-center">{active?.alt}</p>
          {photos.length > 1 && <button type="button" className={control + " shrink-0"} aria-label="Next photo" onClick={() => step(1)}><Icon icon={ChevronRight} size={20} /></button>}
        </div>
      </dialog>
    </>
  );
}
