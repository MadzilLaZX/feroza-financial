import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export function Logo({ tone = "navy", className = "" }: { tone?: "navy" | "white"; className?: string }) {
  return (
    <Image
      src={tone === "navy" ? "/brand/logo-navy.png" : "/brand/logo-white.png"}
      alt="Feroza Financial"
      width={1600}
      height={181}
      className={`h-auto w-[168px] md:w-[196px] ${className}`}
      sizes="200px"
      preload={false}
    />
  );
}

type BtnProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: "primary" | "light" | "ghost";
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", arrow = false, className = "", children, ...rest }: BtnProps) {
  return (
    <Link {...rest} className={`btn btn-${variant} ${className}`}>
      {children}
      {arrow && <ArrowRight aria-hidden className="arrow size-4" strokeWidth={2} />}
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}
