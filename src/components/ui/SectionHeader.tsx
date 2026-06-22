import { type ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`mb-10 max-w-3xl lg:mb-12 ${alignClass} ${className}`}>
      <h2 className="didi-heading">{title}</h2>
      {subtitle && (
        <p className="didi-subheading mt-3">{subtitle}</p>
      )}
    </div>
  );
}

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  background?: "white" | "gray" | "turquoise";
}

export function Section({
  children,
  id,
  className = "",
  background = "white",
}: SectionProps) {
  const bgClass = {
    white: "bg-white",
    gray: "bg-gray-light",
    turquoise: "bg-turquoise",
  }[background];

  return (
    <section id={id} className={`section-padding ${bgClass} ${className}`}>
      <div className="container-wide">{children}</div>
    </section>
  );
}
