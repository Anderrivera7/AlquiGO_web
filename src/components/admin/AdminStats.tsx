import { Clock, CheckCircle2, XCircle, Users } from "lucide-react";
import type { SellerStats } from "@/lib/types/profile";

const cards = [
  { key: "pendiente" as const, label: "Pendientes", icon: Clock, color: "text-orange bg-orange-light" },
  { key: "aprobado" as const, label: "Aprobados (seller)", icon: CheckCircle2, color: "text-green-dark bg-green-light" },
  { key: "rechazado" as const, label: "Rechazados", icon: XCircle, color: "text-red-600 bg-red-50" },
];

export function AdminStats({ stats }: { stats: SellerStats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-xl border border-gray-border bg-white p-5">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-turquoise-light">
          <Users className="h-5 w-5 text-turquoise" />
        </div>
        <p className="text-2xl font-bold text-gray-heading">{stats.total}</p>
        <p className="text-sm text-gray-text">Total solicitudes</p>
      </div>

      {cards.map(({ key, label, icon: Icon, color }) => (
        <div key={key} className="rounded-xl border border-gray-border bg-white p-5">
          <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
            <Icon className="h-5 w-5" />
          </div>
          <p className="text-2xl font-bold text-gray-heading">{stats[key]}</p>
          <p className="text-sm text-gray-text">{label}</p>
        </div>
      ))}
    </div>
  );
}
