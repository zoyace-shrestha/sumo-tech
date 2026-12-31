"use client";

import { useEffect, type ComponentProps, type RefObject } from "react";

export interface FilmSource {
  src: string;
  media?: string;
}

export interface FilmProps extends Omit<ComponentProps<"video">, "src"> {
  sources: readonly FilmSource[];
}

/** A silent, decorative film. The first source whose media query fits is used. */
export const Film = ({ sources, ...props }: FilmProps) => (
  <video muted playsInline disablePictureInPicture tabIndex={-1} aria-hidden="true" {...props}>
    {sources.map(({ src, media }) => (
      <source key={src} src={src} media={media} type="video/mp4" />
    ))}
  </video>
);

/** Plays while `on`, rests otherwise. Motion nobody sees costs battery. */
export const usePlayWhile = (film: RefObject<HTMLVideoElement | null>, on: boolean) => {
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    // A refused autoplay leaves the picture underneath in view.
    if (on) video.play().catch(() => undefined);
    else video.pause();
  }, [film, on]);
};
