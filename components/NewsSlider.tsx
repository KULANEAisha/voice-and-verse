"use client";

import { useRef } from "react";
import NewsCards from "./NewsCards";

export default function NewsSlider() {
  const track = useRef<HTMLDivElement>(null);
  const go = (d: number) => track.current?.scrollBy({ left: d * 364, behavior: "smooth" });

  return (
    <>
      <div className="track" ref={track} tabIndex={0} aria-label="Our latest posts">
        <NewsCards />
      </div>
      <div className="arrows">
        <button className="arr" onClick={() => go(-1)} aria-label="Previous posts">←</button>
        <button className="arr" onClick={() => go(1)} aria-label="Next posts">→</button>
      </div>
    </>
  );
}
