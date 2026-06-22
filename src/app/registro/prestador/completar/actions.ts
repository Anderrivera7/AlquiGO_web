"use server";

import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/client";
import { createServerClient } from "@/lib/supabase/server";

export type CompleteProfileState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Partial<
    Record<"telefono" | "documento_numero" | "terminos", string>
  >;
};

const PHONE_RE = /^(\+51)?9\d{8}$/;

function cleanPhone(value: string) {
  return value.replace(/\s|-/g, "");
}

export async function completeGoogleProfile(
  _prev: CompleteProfileState,
  formData: FormData,
): Promise<CompleteProfileState> {
  const telefono = cleanPhone(formData.get("telefono")?.toString() ?? "");
  const documento_numero = formData.get("documento_numero")?.toString().trim() ?? "";
  const mensaje = formData.get("mensaje")?.toString().trim() || null;
  const terminos = formData.get("terminos") === "on";

  const fieldErrors: CompleteProfileState["fieldErrors"] = {};

  if (!PHONE_RE.test(telefono)) {
    fieldErrors.telefono = "Ingresa un celular peruano válido (9 dígitos).";
  }
  if (documento_numero.length < 8) {
    fieldErrors.documento_numero = "Ingresa un DNI válido.";
  }
  if (!terminos) {
    fieldErrors.terminos = "Debes aceptar los términos.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/registro/prestador");
  }

  const fullName =
    user.user_metadata?.full_name ??
    user.user_metadata?.name ??
    user.email?.split("@")[0] ??
    "Usuario";

  const admin = createAdminClient();

  const { error: metaError } = await admin.auth.admin.updateUserById(user.id, {
    user_metadata: {
      ...user.user_metadata,
      telefono,
      documento_numero,
      mensaje,
      ciudad: "Lima",
      seller_application: true,
      seller_status: "pending",
    },
  });

  if (metaError) {
    console.error("[completeGoogleProfile] metadata:", metaError.message);
    return { error: "No se pudo guardar tu información." };
  }

  const { data: existingProfile } = await admin
    .from("profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  if (existingProfile) {
    const { error: updateError } = await admin
      .from("profiles")
      .update({ full_name: fullName })
      .eq("id", user.id);

    if (updateError) {
      return { error: "Error al actualizar el perfil." };
    }
  } else {
    const { error: insertError } = await admin.from("profiles").insert({
      id: user.id,
      full_name: fullName,
      role: "user",
    });

    if (insertError) {
      console.error("[completeGoogleProfile] profile:", insertError.message);
      return { error: "Error al crear el perfil. Contacta soporte." };
    }
  }

  return { success: true };
}

export async function getGoogleSessionUser() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
