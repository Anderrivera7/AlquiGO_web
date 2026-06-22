import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  linked?: boolean;
  href?: string;
}

const sizeMap = {
  sm: { height: 36, width: 90 },
  md: { height: 48, width: 120 },
  lg: { height: 64, width: 160 },
};

export function Logo({
  className = "",
  size = "md",
  linked = true,
  href = "/",
}: LogoProps) {
  const dimensions = sizeMap[size];

  const image = (
    <Image
      src="/logo-alquigo.png"
      alt="AlquiGo"
      width={dimensions.width}
      height={dimensions.height}
      className="h-auto w-auto object-contain"
      style={{ maxHeight: dimensions.height }}
      priority
    />
  );

  if (!linked) {
    return (
      <span className={`inline-flex shrink-0 items-center ${className}`}>
        {image}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label="AlquiGo - Inicio"
    >
      {image}
    </Link>
  );
}
