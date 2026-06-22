"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/client";
import {
  createAdminSession,
  clearAdminSession,
  verifyAdminSession,
} from "@/lib/admin/auth";
import type {
  Profile,
  SellerApplication,
  SellerStats,
  SellerStatus,
} from "@/lib/types/profile";

function getSellerStatus(profile: Profile, user: User): SellerStatus {
  if (profile.role === "seller") return "aprobado";
  if (user.user_metadata?.seller_status === "rejected") return "rechazado";
  return "pendiente";
}

function toApplication(profile: Profile, user: User): SellerApplication {
  return {
    id: profile.id,
    email: user.email ?? "",
    full_name: profile.full_name,
    role: profile.role,
    created_at: profile.created_at,
    telefono: (user.user_metadata?.telefono as string) ?? null,
    documento_numero: (user.user_metadata?.documento_numero as string) ?? null,
    mensaje: (user.user_metadata?.mensaje as string) ?? null,
    status: getSellerStatus(profile, user),
  };
}

async function fetchSellerApplications(): Promise<SellerApplication[]> {
  const supabase = createAdminClient();

  const [{ data: profiles, error: profilesError }, { data: usersData, error: usersError }] =
    await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.auth.admin.listUsers({ perPage: 1000 }),
    ]);

  if (profilesError) {
    console.error("[fetchSellerApplications] profiles:", profilesError.message);
    throw new Error(profilesError.message);
  }

  if (usersError) {
    console.error("[fetchSellerApplications] users:", usersError.message);
    throw new Error(usersError.message);
  }

  const usersById = new Map(usersData.users.map((u) => [u.id, u]));

  return (profiles as Profile[])
    .filter((profile) => {
      const user = usersById.get(profile.id);
      return user?.user_metadata?.seller_application === true;
    })
    .map((profile) => toApplication(profile, usersById.get(profile.id)!));
}

export async function loginAdmin(
  _prev: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const password = formData.get("password")?.toString() ?? "";
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    return { error: "ADMIN_PASSWORD no está configurado en el servidor." };
  }

  if (password !== adminPassword) {
    return { error: "Contraseña incorrecta." };
  }

  await createAdminSession();
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function getSellerApplications(
  filtro: SellerStatus | "todos" = "pendiente",
): Promise<{ data: SellerApplication[]; error?: string }> {
  const isAdmin = await verifyAdminSession();
  if (!isAdmin) return { data: [], error: "No autorizado." };

  try {
    const applications = await fetchSellerApplications();
    if (filtro === "todos") return { data: applications };
    return { data: applications.filter((a) => a.status === filtro) };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido";
    return { data: [], error: message };
  }
}

export async function getSellerStats(): Promise<SellerStats> {
  const isAdmin = await verifyAdminSession();
  if (!isAdmin) {
    return { pendiente: 0, aprobado: 0, rechazado: 0, total: 0 };
  }

  try {
    const applications = await fetchSellerApplications();
    return applications.reduce(
      (acc, app) => {
        acc[app.status]++;
        acc.total++;
        return acc;
      },
      { pendiente: 0, aprobado: 0, rechazado: 0, total: 0 },
    );
  } catch {
    return { pendiente: 0, aprobado: 0, rechazado: 0, total: 0 };
  }
}

export async function approveSeller(
  id: string,
): Promise<{ success?: boolean; error?: string }> {
  const isAdmin = await verifyAdminSession();
  if (!isAdmin) return { error: "No autorizado." };

  const supabase = createAdminClient();

  const { data: userData, error: userError } =
    await supabase.auth.admin.getUserById(id);
  if (userError || !userData.user) {
    return { error: "Usuario no encontrado." };
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({ role: "seller" })
    .eq("id", id)
    .eq("role", "user");

  if (profileError) {
    console.error("[approveSeller]", profileError.message);
    return { error: "No se pudo aprobar la solicitud." };
  }

  await supabase.auth.admin.updateUserById(id, {
    user_metadata: {
      ...userData.user.user_metadata,
      seller_status: "approved",
    },
  });

  revalidatePath("/admin");
  return { success: true };
}

export async function rejectSeller(
  id: string,
): Promise<{ success?: boolean; error?: string }> {
  const isAdmin = await verifyAdminSession();
  if (!isAdmin) return { error: "No autorizado." };

  const supabase = createAdminClient();

  const { data: userData, error: userError } =
    await supabase.auth.admin.getUserById(id);
  if (userError || !userData.user) {
    return { error: "Usuario no encontrado." };
  }

  await supabase.auth.admin.updateUserById(id, {
    user_metadata: {
      ...userData.user.user_metadata,
      seller_status: "rejected",
    },
  });

  revalidatePath("/admin");
  return { success: true };
}
