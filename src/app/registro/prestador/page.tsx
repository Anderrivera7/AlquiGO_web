import type { Metadata } from "next";
import { RegistroPrestadorLayout } from "@/components/registro/RegistroPrestadorLayout";

export const metadata: Metadata = {
  title: "Registro de prestador | AlquiGo",
  description: "Regístrate como prestador en AlquiGo Lima con Google o correo electrónico.",
};

export default async function RegistroPrestadorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  return <RegistroPrestadorLayout authError={params.error === "auth"} />;
}
