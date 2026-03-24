"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function DashboardPropietarioPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      const { data: profile } = await supabase
        .from("users")
        .select("id, is_owner, is_admin")
        .eq("email", user.email)
        .single();

      if (!profile) {
        window.location.href = "/login";
        return;
      }

      if (!profile.is_owner && !profile.is_admin) {
        setError("No tienes permisos para este módulo.");
        setLoading(false);
        return;
      }

      let query = supabase
        .from("properties")
        .select("*");

      if (!profile.is_admin) {
        query = query.eq("owner_user_id", profile.id);
      }

      const { data: props } = await query;

      setData(props || []);
      setLoading(false);
    }

    load();
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Cargando...</div>;

  if (error)
    return (
      <div style={{ padding: 20, color: "red", fontWeight: "bold" }}>
        {error}
      </div>
    );

  return (
    <div style={{ padding: 20 }}>
      <h1>Dashboard Propietario</h1>

      {data.map((p) => (
        <div key={p.id} style={{ marginBottom: 20 }}>
          <h3>
            {p.name} - {p.city}
          </h3>
        </div>
      ))}
    </div>
  );
}