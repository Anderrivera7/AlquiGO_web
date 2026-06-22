"use server";

import { createAdminClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type RegisterPrestadorState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Partial<
    Record<
      "nombre" | "email" | "telefono" | "documento_numero" | "password" | "terminos",
      string
    >
  >;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(\+51)?9\d{8}$/;

function cleanPhone(value: string) {
  return value.replace(/\s|-/g, "");
}

export async function registerPrestador(
  _prev: RegisterPrestadorState,
  formData: FormData,
): Promise<RegisterPrestadorState> {
  const nombre = formData.get("nombre")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim().toLowerCase() ?? "";
  const telefono = cleanPhone(formData.get("telefono")?.toString() ?? "");
  const documento_numero = formData.get("documento_numero")?.toString().trim() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const mensaje = formData.get("mensaje")?.toString().trim() || null;
  const terminos = formData.get("terminos") === "on";

  const fieldErrors: RegisterPrestadorState["fieldErrors"] = {};

  if (nombre.length < 3) fieldErrors.nombre = "Ingresa tu nombre completo.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Ingresa un correo válido.";
  if (!PHONE_RE.test(telefono)) fieldErrors.telefono = "Ingresa un celular peruano válido (9 dígitos).";
  if (documento_numero.length < 8) fieldErrors.documento_numero = "Ingresa un DNI válido.";
  if (password.length < 6) fieldErrors.password = "La contraseña debe tener al menos 6 caracteres.";
  if (!terminos) fieldErrors.terminos = "Debes aceptar los términos.";

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase no está configurado. Revisa NEXT_PUBLIC_SUPABASE_URL en .env.local.",
    };
  }

  try {
    const supabase = createAdminClient();

    const { data: authData, error: authError } =
      await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          telefono,
          documento_numero,
          mensaje,
          ciudad: "Lima",
          seller_application: true,
          seller_status: "pending",
        },
      });

    if (authError) {
      if (authError.message.includes("already been registered")) {
        return { error: "Este correo ya está registrado." };
      }
      console.error("[registerPrestador] auth:", authError.message);
      return { error: "No pudimos crear la cuenta. Intenta de nuevo." };
    }

    const { error: profileError } = await supabase.from("profiles").insert({
      id: authData.user.id,
      full_name: nombre,
      role: "user",
    });

    if (profileError) {
      await supabase.auth.admin.deleteUser(authData.user.id);
      console.error("[registerPrestador] profile:", profileError.message);
      return {
        error:
          "Error al crear el perfil. Verifica que la tabla profiles exista en Supabase.",
      };
    }

    return { success: true };
  } catch (err) {
    console.error("[registerPrestador]", err);
    return { error: "Error de conexión con Supabase. Verifica tu configuración." };
  }
}
