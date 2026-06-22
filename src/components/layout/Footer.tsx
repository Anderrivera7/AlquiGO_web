import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-gray-border bg-white" role="contentinfo">
      <div className="container-wide section-padding !py-10 !pb-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size="sm" />
            <p className="mt-3 text-sm text-gray-text">
              Alquiler temporal de productos en Lima, Perú.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-gray-heading">Alquilar</h3>
            <ul className="space-y-2" role="list">
              {FOOTER_LINKS.alquilar.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-text hover:text-turquoise">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-gray-heading">Prestadores</h3>
            <ul className="space-y-2" role="list">
              {FOOTER_LINKS.prestadores.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-text hover:text-turquoise">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-gray-heading">Legal</h3>
            <ul className="space-y-2" role="list">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-gray-text hover:text-turquoise">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 border-t border-gray-border pt-6 text-center text-sm text-gray-muted">
          &copy; AlquiGo {new Date().getFullYear()} · Lima, Perú
        </p>
      </div>
    </footer>
  );
}
