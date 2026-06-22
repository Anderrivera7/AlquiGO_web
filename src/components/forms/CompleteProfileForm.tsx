"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, CheckCircle2, User } from "lucide-react";
import {
  completeGoogleProfile,
  type CompleteProfileState,
} from "@/app/registro/prestador/completar/actions";

const initialState: CompleteProfileState = {};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-sm text-red-600">{message}</p>;
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-gray-border bg-white px-4 py-3 text-gray-heading outline-none transition-all focus:border-turquoise focus:ring-2 focus:ring-turquoise/20";

export function CompleteProfileForm({
  email,
  fullName,
}: {
  email: string;
  fullName: string;
}) {
  const [state, action, pending] = useActionState(completeGoogleProfile, initialState);

  if (state.success) {
    return (
      <div className="rounded-2xl border border-green-light bg-green-light/40 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-green-dark" />
        <h2 className="mt-4 text-xl font-bold text-green-dark">¡Solicitud enviada!</h2>
        <p className="mt-2 text-sm text-gray-text">
          Revisaremos tu registro y te contactaremos pronto.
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
    <form action={action} className="space-y-5" noValidate>
      {state.error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div className="flex items-center gap-3 rounded-xl bg-turquoise-light p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
          <User className="h-5 w-5 text-turquoise" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold text-gray-heading">{fullName}</p>
          <p className="truncate text-sm text-gray-text">{email}</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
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
        <label htmlFor="mensaje" className="text-sm font-medium text-gray-heading">
          ¿Qué productos quieres prestar? (opcional)
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={3}
          className={`${inputClass} resize-none`}
          placeholder="Herramientas, cámara, equipo de sonido..."
        />
      </div>

      <label className="flex items-start gap-3">
        <input type="checkbox" name="terminos" className="mt-1 h-4 w-4 rounded text-turquoise" />
        <span className="text-sm text-gray-text">
          Acepto los términos y autorizo el uso de mis datos para gestionar mi registro.
        </span>
      </label>
      <FieldError message={state.fieldErrors?.terminos} />

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-turquoise py-3.5 text-sm font-semibold text-white hover:bg-turquoise-dark disabled:opacity-60"
      >
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {pending ? "Enviando..." : "Enviar solicitud"}
      </button>
    </form>
  );
}
