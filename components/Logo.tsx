import Image from "next/image";

// full = tagline wala logo (footer ke liye)
export default function Logo({ src = "/images/logo.png", alt = "COLD MAKE", full = false }: { src?: string; alt?: string; full?: boolean }) {
  // Admin panel se apna logo upload kiya ho to wahi dikhega
  const useFull = full && src === "/images/logo.png";
  return <Image src={useFull ? "/images/logo-full.png" : src} alt={alt} width={900} height={useFull ? 319 : 229} priority={!full} className={useFull ? "h-20 w-auto" : "h-12 w-auto sm:h-14"} />;
}
