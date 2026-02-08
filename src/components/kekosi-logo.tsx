import Link from "next/link";
import Image from "next/image";

export function KekosiLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={className} aria-label="Kekosi home">
      <span className="flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="Kekosi Logo"
          width={120}
          height={40}
          className="h-10 w-auto object-contain"
          priority
        />
        <div className="leading-tight">
          <div className="font-sans text-sm tracking-tight">Kekosi</div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-foreground/70">
            Consultancy
          </div>
        </div>
      </span>
    </Link>
  );
}
