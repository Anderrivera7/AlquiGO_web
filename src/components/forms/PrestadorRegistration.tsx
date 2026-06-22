"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2 } from "lucide-react";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import {
  registerPrestador,
  type RegisterPrestadorState,
} from "@/app/registro/prestador/actions";

const initialState: RegisterPrestadorState = {};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-sm text-red-600">{message}</p>;
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-gray-border bg-white px-4 py-3 text-gray-heading outline-none transition-all focus:border-turquoise focus:ring-2 focus:ring-turquoise/20";

export function PrestadorRegistration() {
  const [state, action, pending] = useActionState(registerPrestador, initialState);

  if (state.success) {
    return (
      <div className="py-4 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-dark" />
        <h3 className="mt-4 text-xl font-bold text-green-dark">¡Registro recibido!</h3>
        <p className="mt-2 text-sm text-gray-text">
          Revisaremos tu solicitud y te contactaremos pronto.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-turquoise px-6 py-2.5 text-sm font-semibold text-white hover:bg-turquoise-dark"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <GoogleSignInButton />

      <div className="relative flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-border" />
        <span className="text-xs font-medium uppercase tracking-wide text-gray-muted">
          o con correo
        </span>
        <div className="h-px flex-1 bg-gray-border" />
      </div>

      <form action={action} className="space-y-4" noValidate>
        {state.error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}

        <div>
          <label htmlFor="nombre" className="text-sm font-medium text-gray-heading">
            Nombre completo
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Ej. Juan Pérez"
          />
          <FieldError message={state.fieldErrors?.nombre} />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-gray-heading">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="tu@correo.com"
          />
          <FieldError message={state.fieldErrors?.email} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="telefono" className="text-sm font-medium text-gray-heading">
              Celular
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              required
              className={inputClass}
              placeholder="987 654 321"
            />
            <FieldError message={state.fieldErrors?.telefono} />
          </div>
          <div>
            <label htmlFor="documento_numero" className="text-sm font-medium text-gray-heading">
              DNI
            </label>
            <input
              id="documento_numero"
              name="documento_numero"
              type="text"
              required
              maxLength={8}
              inputMode="numeric"
              className={inputClass}
              placeholder="12345678"
            />
            <FieldError message={state.fieldErrors?.documento_numero} />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-medium text-gray-heading">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            className={inputClass}
            placeholder="Mínimo 6 caracteres"
          />
          <FieldError message={state.fieldErrors?.password} />
        </div>

        <input type="hidden" name="ciudad" value="Lima" />

        <div>
          <label htmlFor="mensaje" className="text-sm font-medium text-gray-heading">
            Productos a prestar (opcional)
          </label>
          <textarea
            id="mensaje"
            name="mensaje"
            rows={2}
            className={`${inputClass} resize-none`}
            placeholder="Herramientas, cámara..."
          />
        </div>

        <label className="flex items-start gap-3">
          <input type="checkbox" name="terminos" className="mt-1 h-4 w-4 rounded text-turquoise" />
          <span className="text-sm text-gray-text">
            Acepto los términos y autorizo el uso de mis datos.
          </span>
        </label>
        <FieldError message={state.fieldErrors?.terminos} />

        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-turquoise py-3.5 text-sm font-semibold text-white transition-colors hover:bg-turquoise-dark disabled:opacity-60"
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" />}
          {pending ? "Enviando..." : "Crear cuenta de prestador"}
        </button>
      </form>
    </div>
  );
}
