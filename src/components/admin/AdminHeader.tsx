import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { logoutAdmin } from "@/app/admin/actions";

export function AdminHeader() {
  return (
    <header className="border-b border-gray-border bg-white">
      <div className="container-wide flex h-14 items-center justify-between px-4 sm:h-16">
        <div className="flex items-center gap-4">
          <Logo size="sm" href="/admin" />
          <span className="hidden text-sm font-medium text-gray-muted sm:inline">
            Admin
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-sm text-gray-text hover:text-turquoise"
          >
            Ver sitio
          </Link>
          <form action={logoutAdmin}>
            <button
              type="submit"
              className="rounded-lg border border-gray-border px-3 py-1.5 text-sm font-medium text-gray-text transition-colors hover:border-turquoise hover:text-turquoise"
            >
              Salir
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
