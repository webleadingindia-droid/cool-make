import Image from "next/image";
export default function Logo({ src = "/images/logo.png", alt = "COLD MAKE" }: { src?: string; alt?: string }) {
  return <Image src={src} alt={alt} width={900} height={175} priority className="h-9 w-auto sm:h-11" />;
}
