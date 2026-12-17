import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = { src: string; alt: string; className?: string; priority?: boolean };

/** Laptop (MacBook-like) con la imagen dentro de la pantalla. */
export function LaptopMockup({ src, alt, className, priority }: Props) {
  return (
    <div className={cn("relative mx-auto w-full", className)}>
      <div className="rounded-t-[1.1rem] border border-white/15 bg-[#15161a] p-[2.2%] pb-[2.4%] shadow-[0_30px_80px_-20px_rgba(16,185,129,.25)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[.45rem] bg-black">
          <Image src={src} alt={alt} fill sizes="(min-width:1024px) 720px, 90vw" className="object-cover object-top" priority={priority} />
          <div className="absolute left-1/2 top-0 h-[2.2%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#15161a]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent" />
        </div>
      </div>
      <div className="relative -mx-[5%] h-2.5 w-[110%] rounded-b-[1.2rem] border-x border-b border-white/15 bg-gradient-to-b from-[#2a2c33] to-[#15161a]">
        <div className="absolute left-1/2 top-0 h-1 w-[16%] -translate-x-1/2 rounded-b-md bg-black/60" />
      </div>
    </div>
  );
}

/** Teléfono (isla dinámica) con la imagen dentro de la pantalla. */
export function PhoneMockup({ src, alt, className, priority }: Props) {
  return (
    <div className={cn("relative aspect-[9/19] w-full rounded-[2.4rem] border border-white/20 bg-[#15161a] p-[3.5%] shadow-[0_30px_80px_-15px_rgba(0,0,0,.8)]", className)}>
      <div className="relative h-full overflow-hidden rounded-[2rem] bg-black">
        <Image src={src} alt={alt} fill sizes="260px" className="object-cover" priority={priority} />
        <div className="absolute left-1/2 top-[2.2%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent" />
      </div>
      <span className="absolute -right-[2px] top-[22%] h-[10%] w-[3px] rounded-r bg-white/20" />
      <span className="absolute -left-[2px] top-[18%] h-[6%] w-[3px] rounded-l bg-white/20" />
    </div>
  );
}
