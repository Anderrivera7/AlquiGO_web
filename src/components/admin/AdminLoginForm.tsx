"use client";

import { useActionState } from "react";
import { Loader2, Lock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { loginAdmin } from "@/app/admin/actions";

export function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAdmin, {});

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="mb-8 text-center">
        <Logo size="md" linked={false} />
        <h1 className="mt-6 text-2xl font-bold text-gray-heading">Panel Admin</h1>
        <p className="mt-2 text-sm text-gray-text">
          Ingresa la contraseña para gestionar solicitudes.
        </p>
      </div>

      <form action={action} className="space-y-4">
        {state.error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.error}
          </div>
        )}

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-heading">
            Contraseña
          </label>
          <div className="relative mt-1">
            <Lock
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-muted"
              aria-hidden="true"
            />
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-gray-border py-3 pl-10 pr-4 outline-none focus:border-turquoise focus:ring-2 focus:ring-turquoise/20"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-turquoise py-3 font-semibold text-white transition-colors hover:bg-turquoise-dark disabled:opacity-60"
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Ingresando...
            </>
          ) : (
            "Ingresar"
          )}
        </button>
      </form>
    </div>
  );
}
