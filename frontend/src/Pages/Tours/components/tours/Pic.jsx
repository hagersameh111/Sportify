import { ImageIcon } from "lucide-react";

export default function Pic({ src, alt = "", className = "" }) {
  return src
    ? <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />
    : <span role="img" aria-label={alt || "Image placeholder"} className={`grid place-items-center bg-primary/10 text-primary/30 ${className}`}><ImageIcon size={32} /></span>;
}
