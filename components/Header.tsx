import Image from "next/image";

export function Header() {
  return (
    <header className="relative z-10 flex justify-center px-5 pt-6 sm:pt-8">
      <Image src="/digital-martin-logo.webp" alt="Digital Martin" width={256} height={256} priority className="h-auto w-[140px] drop-shadow-[0_0_24px_rgba(77,141,240,0.28)] sm:w-[180px]" />
    </header>
  );
}
