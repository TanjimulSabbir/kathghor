"use client";

import { useState } from "react";
import Image from "next/image";

function PlayIcon() {
  return (
    <svg viewBox="0 0 68 48" className="h-14 w-20 min-[561px]:h-16 min-[561px]:w-24">
      <path
        d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
        fill="#f00"
      />
      <path d="M45 24 27 14v20" fill="#fff" />
    </svg>
  );
}

export default function ShowroomSection({
  youtubeId,
  title = "Experience Our Showroom",
  subtitle = "Discover the Kathghor Experience: A Video Tour of Our Showroom",
}: {
  youtubeId: string;
  title?: string;
  subtitle?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="border-t border-line py-14">
      <div className="wrap">
        <div className="mb-8 flex flex-col gap-2 border-b border-line pb-6 min-[721px]:flex-row min-[721px]:items-end min-[721px]:justify-between min-[721px]:gap-6">
          <h2 className="font-display text-3xl font-bold text-ink min-[721px]:text-4xl">
            {title}
          </h2>
          <p className="text-sm text-ink-soft min-[721px]:max-w-[340px] min-[721px]:text-right">
            {subtitle}
          </p>
        </div>

        <div className="mx-auto max-w-[900px] overflow-hidden rounded-2xl border border-line bg-ink shadow-panel">
          <div className="relative aspect-video">
            {playing ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
                title={title}
                allow="accelerated-video-decode; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <button
                onClick={() => setPlaying(true)}
                aria-label={`Play video: ${title}`}
                className="group absolute inset-0 h-full w-full"
              >
                <Image
                  src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                  alt={title}
                  fill
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-ink/25 transition-colors group-hover:bg-ink/10" />
                <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform group-hover:scale-105">
                  <PlayIcon />
                </span>
                <span className="absolute bottom-4 right-5 flex items-center gap-1.5 text-sm font-semibold text-white">
                  Watch on
                  <svg viewBox="0 0 24 24" className="h-4 w-6" fill="#fff">
                    <rect width="24" height="17" y="3.5" rx="4" fill="#f00" />
                    <path d="M10 8.5v7l6-3.5-6-3.5z" fill="#fff" />
                  </svg>
                  YouTube
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}