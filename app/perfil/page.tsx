"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

type AppUser = {
  id: string;
  name: string;
  email: string;
  is_member: boolean;
  is_owner: boolean;
  is_admin: boolean;
};

export default function PerfilPage() {
  const [authEmail, setAuthEmail] = useState("");
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user?.email) {
        window.location.href = "/login";
        return;
      }

      setAuthEmail(user.email);

      const { data, error } = await supabase
        .from("users")
        .select("id, name, email, is_member, is_owner, is_admin")
        .eq("email", user.email)
        .single();

      if (error || !data) {
        setLoading(false);
        return;
      }

      setAppUser(data);
      setLoading(false);
    }

    loadProfile();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return <div style={{ padding: "24px" }}>Cargando perfil...</div>;
  }

  return (
    <div style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Mi perfil</h1>

      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "16px",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <p><strong>Email auth:</strong> {authEmail}</p>
        <p><strong>Nombre:</strong> {appUser?.name}</p>
        <p><strong>Email app:</strong> {appUser?.email}</p>
        <p><strong>Miembro:</strong> {appUser?.is_member ? "Sí" : "No"}</p>
        <p><strong>Propietario:</strong> {appUser?.is_owner ? "Sí" : "No"}</p>
        <p><strong>Admin:</strong> {appUser?.is_admin ? "Sí" : "No"}</p>
      </div>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {appUser?.is_owner && (
          <a href="/dashboard/propietario">Ir a dashboard propietario</a>
        )}

        <button
          onClick={handleLogout}
          style={{
            padding: "10px 14px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            background: "white",
            cursor: "pointer",
          }}
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}