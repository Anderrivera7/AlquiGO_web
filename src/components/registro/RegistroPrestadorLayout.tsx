import Link from "next/link";
import { Check, TrendingUp, Shield } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { PrestadorRegistration } from "@/components/forms/PrestadorRegistration";

const benefits = [
  { icon: TrendingUp, text: "Genera ingresos con productos que no usas" },
  { icon: Shield, text: "Pagos seguros y soporte en Lima" },
  { icon: Check, text: "Publicación gratuita de tus artículos" },
];

export function RegistroPrestadorLayout({
  authError,
}: {
  authError?: boolean;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      {/* Panel izquierdo — inspirado DiDi, colores AlquiGo */}
      <div className="relative flex flex-col justify-between bg-turquoise px-6 py-10 text-white sm:px-10 lg:px-14 lg:py-14">
        <div>
          <Link href="/" className="inline-block">
            <Logo size="md" linked={false} />
          </Link>
          <h1 className="mt-10 text-3xl font-bold leading-tight sm:text-4xl">
            Convierte tus productos en ingresos
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/85">
            Regístrate como prestador en Lima y empieza a alquilar tus artículos de forma segura.
          </p>
          <ul className="mt-8 space-y-4" role="list">
            {benefits.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium sm:text-base">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-sm text-white/60">AlquiGo · Lima, Perú</p>
      </div>

      {/* Panel derecho — formulario */}
      <div className="flex flex-col bg-gray-light px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
        <Link
          href="/"
          className="mb-6 text-sm font-medium text-turquoise hover:underline lg:hidden"
        >
          ← Volver al inicio
        </Link>

        <div className="mx-auto w-full max-w-md flex-1">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-heading">Regístrate como prestador</h2>
            <p className="mt-2 text-gray-text">
              Elige Google o completa el formulario con tu correo.
            </p>
          </div>

          {authError && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              No se pudo completar el inicio de sesión con Google. Intenta de nuevo.
            </div>
          )}

          <div className="rounded-2xl border border-gray-border bg-white p-6 shadow-soft sm:p-8">
            <PrestadorRegistration />
          </div>
        </div>
      </div>
    </div>
  );
}
