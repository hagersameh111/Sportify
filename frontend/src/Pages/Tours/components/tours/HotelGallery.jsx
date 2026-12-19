import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Pic from "./Pic";

/** Image carousel with arrows and dots. With no images it shows one placeholder slide. */
export default function HotelGallery({ images = [], alt, className = "" }) {
  const slides = images.length ? images : [""];
  const [i, setI] = useState(0);
  const go = (d) => setI((x) => (x + d + slides.length) % slides.length);
  const arrow = "absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-surface/90 text-ink shadow hover:bg-surface";
  return (
    <div className={`relative overflow-hidden ${className}`} role="group" aria-roledescription="carousel" aria-label={`${alt} photos`}>
      <Pic src={slides[i]} alt={`${alt} photo ${i + 1} of ${slides.length}`} className="h-full w-full" />
      {slides.length > 1 && (
        <>
          <button aria-label="Previous photo" onClick={() => go(-1)} className={`${arrow} left-3`}><ChevronLeft size={18} /></button>
          <button aria-label="Next photo" onClick={() => go(1)} className={`${arrow} right-3`}><ChevronRight size={18} /></button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {slides.map((_, n) => <button key={n} aria-label={`Show photo ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} className={`h-1.5 rounded-full transition-all ${n === i ? "w-5 bg-surface" : "w-1.5 bg-surface/60"}`} />)}
          </div>
        </>
      )}
    </div>
  );
}
