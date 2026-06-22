"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="es">
      <body className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
        <div className="max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-xl font-bold text-gray-900">Algo salió mal</h1>
          <p className="mt-2 text-sm text-gray-600">
            {error.message || "Error inesperado en la aplicación."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 rounded-full bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Reintentar
          </button>
        </div>
      </body>
    </html>
  );
}
