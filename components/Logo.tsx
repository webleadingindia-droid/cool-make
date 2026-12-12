import Image from "next/image";
export default function Logo() {
  return <Image src="/images/logo.png" alt="COLD MAKE" width={900} height={175} priority className="h-9 w-auto sm:h-11" />;
}
