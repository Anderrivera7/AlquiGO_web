import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminStats } from "@/components/admin/AdminStats";
import { SellerApplicationsList } from "@/components/admin/SellerApplicationsList";
import { getSellerApplications, getSellerStats } from "@/app/admin/actions";
import type { SellerStatus } from "@/lib/types/profile";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | AlquiGo Admin",
  robots: { index: false, follow: false },
};

const validEstados: (SellerStatus | "todos")[] = [
  "pendiente",
  "aprobado",
  "rechazado",
  "todos",
];

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string }>;
}) {
  const params = await searchParams;
  const filtro = validEstados.includes(params.estado as SellerStatus | "todos")
    ? (params.estado as SellerStatus | "todos")
    : "pendiente";

  const [{ data: applications, error }, stats] = await Promise.all([
    getSellerApplications(filtro),
    getSellerStats(),
  ]);

  return (
    <div className="min-h-screen bg-gray-light">
      <AdminHeader />
      <main className="container-wide space-y-8 px-4 py-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-heading">Dashboard</h1>
          <p className="mt-1 text-gray-text">
            Gestiona solicitudes y aprueba prestadores (rol seller).
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            <p className="font-semibold">Error al conectar con Supabase</p>
            <p className="mt-1">{error}</p>
            <p className="mt-2 text-red-600">
              Verifica que <code className="rounded bg-red-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code> sea{" "}
              <strong>https://rnmbcqnxeynwprmfqzra.supabase.co</strong> y que la tabla{" "}
              <code className="rounded bg-red-100 px-1">profiles</code> exista.
            </p>
          </div>
        )}

        <AdminStats stats={stats} />
        <SellerApplicationsList applications={applications} filtro={filtro} />
      </main>
    </div>
  );
}
