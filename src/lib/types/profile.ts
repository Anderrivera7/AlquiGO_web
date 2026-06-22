export type UserRole = "user" | "seller";

export type SellerStatus = "pendiente" | "aprobado" | "rechazado";

export type Profile = {
  id: string;
  full_name: string;
  role: UserRole;
  created_at: string;
};

export type SellerApplication = {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
  telefono: string | null;
  documento_numero: string | null;
  mensaje: string | null;
  status: SellerStatus;
};

export type SellerStats = {
  pendiente: number;
  aprobado: number;
  rechazado: number;
  total: number;
};
