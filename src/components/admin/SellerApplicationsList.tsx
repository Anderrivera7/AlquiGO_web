"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Mail,
  Phone,
  CreditCard,
  MessageSquare,
  Check,
  X,
  Loader2,
} from "lucide-react";
import { approveSeller, rejectSeller } from "@/app/admin/actions";
import type { SellerApplication, SellerStatus } from "@/lib/types/profile";

const filters: { value: SellerStatus | "todos"; label: string }[] = [
  { value: "pendiente", label: "Pendientes" },
  { value: "aprobado", label: "Aprobados" },
  { value: "rechazado", label: "Rechazados" },
  { value: "todos", label: "Todos" },
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("es-PE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function StatusBadge({ status }: { status: SellerStatus }) {
  const styles = {
    pendiente: "bg-orange-light text-orange",
    aprobado: "bg-green-light text-green-dark",
    rechazado: "bg-red-50 text-red-600",
  };
  const labels = {
    pendiente: "Pendiente",
    aprobado: "Aprobado",
    rechazado: "Rechazado",
  };
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

function ApplicationRow({ application }: { application: SellerApplication }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleApprove = () => {
    setFeedback(null);
    startTransition(async () => {
      const result = await approveSeller(application.id);
      setFeedback(result.error ?? null);
      if (!result.error) setOpen(false);
    });
  };

  const handleReject = () => {
    setFeedback(null);
    startTransition(async () => {
      const result = await rejectSeller(application.id);
      setFeedback(result.error ?? null);
      if (!result.error) setOpen(false);
    });
  };

  return (
    <article className="overflow-hidden rounded-xl border border-gray-border bg-white">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-gray-light/50"
        aria-expanded={open}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-gray-heading">{application.full_name}</h3>
            <StatusBadge status={application.status} />
          </div>
          <p className="mt-0.5 truncate text-sm text-gray-muted">{application.email}</p>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-turquoise transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="border-t border-gray-border px-5 pb-5 pt-4">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-2 text-gray-text">
              <Mail className="h-4 w-4 text-turquoise" />
              <span>{application.email}</span>
            </div>
            {application.telefono && (
              <div className="flex items-center gap-2 text-gray-text">
                <Phone className="h-4 w-4 text-turquoise" />
                <span>{application.telefono}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-gray-text">
              <span className="font-medium">Ciudad:</span> Lima
            </div>
            {application.documento_numero && (
              <div className="flex items-center gap-2 text-gray-text">
                <CreditCard className="h-4 w-4 text-turquoise" />
                <span>DNI: {application.documento_numero}</span>
              </div>
            )}
          </dl>

          {application.mensaje && (
            <div className="mt-4 flex gap-2 rounded-lg bg-gray-light p-3 text-sm text-gray-text">
              <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
              <p>{application.mensaje}</p>
            </div>
          )}

          <p className="mt-3 text-xs text-gray-muted">
            Registro: {formatDate(application.created_at)}
          </p>

          {feedback && (
            <p className="mt-3 text-sm text-red-600" role="alert">{feedback}</p>
          )}

          {application.status === "pendiente" && (
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={pending}
                onClick={handleApprove}
                className="inline-flex items-center gap-2 rounded-full bg-turquoise px-5 py-2.5 text-sm font-semibold text-white hover:bg-turquoise-dark disabled:opacity-60"
              >
                {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                Aprobar como prestador
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={handleReject}
                className="inline-flex items-center gap-2 rounded-full border border-red-200 px-5 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
              >
                <X className="h-4 w-4" />
                Rechazar
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

export function SellerApplicationsList({
  applications,
  filtro,
}: {
  applications: SellerApplication[];
  filtro: SellerStatus | "todos";
}) {
  return (
    <section>
      <div className="rounded-t-xl bg-turquoise px-5 py-4 sm:px-6">
        <h2 className="text-lg font-bold text-white sm:text-xl">
          Solicitudes de prestadores
        </h2>
        <p className="mt-1 text-sm text-white/80">
          Aprueba usuarios para cambiar su rol a seller en Lima.
        </p>
      </div>

      <div className="rounded-b-xl border border-t-0 border-gray-border bg-turquoise-light/30 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {filters.map((f) => (
            <Link
              key={f.value}
              href={f.value === "pendiente" ? "/admin" : `/admin?estado=${f.value}`}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filtro === f.value
                  ? "bg-turquoise text-white"
                  : "bg-white text-gray-text hover:text-turquoise"
              }`}
            >
              {f.label}
            </Link>
          ))}
        </div>

        {applications.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-border bg-white py-12 text-center">
            <p className="text-gray-text">No hay solicitudes en esta categoría.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <ApplicationRow key={app.id} application={app} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
