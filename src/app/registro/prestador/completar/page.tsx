import { redirect } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { CompleteProfileForm } from "@/components/forms/CompleteProfileForm";
import { getGoogleSessionUser } from "./actions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Completar registro | AlquiGo",
  robots: { index: false, follow: false },
};

export default async function CompletarRegistroPage() {
  const user = await getGoogleSessionUser();

  if (!user) {
    redirect("/registro/prestador");
  }

  const fullName =
    (user.user_metadata?.full_name as string) ??
    (user.user_metadata?.name as string) ??
    user.email?.split("@")[0] ??
    "Usuario";

  const alreadyApplied = user.user_metadata?.seller_application === true;

  if (alreadyApplied) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-light px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-card">
          <Logo size="md" linked={false} className="mx-auto" />
          <h1 className="mt-6 text-xl font-bold text-gray-heading">Ya enviaste tu solicitud</h1>
          <p className="mt-2 text-sm text-gray-text">
            Estamos revisando tu registro como prestador.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-turquoise px-6 py-2.5 text-sm font-semibold text-white"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-light">
      <header className="border-b border-gray-border bg-white px-4 py-4">
        <Link href="/registro/prestador" className="text-sm font-medium text-turquoise hover:underline">
          ← Volver
        </Link>
      </header>
      <main className="container-wide flex justify-center px-4 py-10">
        <div className="w-full max-w-lg">
          <div className="mb-8 text-center">
            <Logo size="md" linked={false} className="mx-auto" />
            <h1 className="mt-6 text-2xl font-bold text-gray-heading">Un paso más</h1>
            <p className="mt-2 text-gray-text">
              Completa tus datos para solicitar ser prestador en Lima.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-border bg-white p-6 shadow-soft sm:p-8">
            <CompleteProfileForm email={user.email ?? ""} fullName={fullName} />
          </div>
        </div>
      </main>
    </div>
  );
}
