"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";

type Financial = {
  property_id: string;
  theoretical_income: number;
  real_income: number;
  theoretical_costs: number;
  real_costs: number;
  myomm_fee: number;
  theoretical_profit: number;
  real_profit: number;
  available_cash: number;
  deficit: number;
};

type Property = {
  id: string;
  name: string;
  city: string;
  owner_user_id: string | null;
};

type AppUser = {
  id: string;
  name: string;
  email: string;
  is_member: boolean;
  is_owner: boolean;
  is_admin: boolean;
};

export default function DashboardPropietarioPage() {
  const [financials, setFinancials] = useState<Financial[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError("");

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user?.email) {
        setError("Debes iniciar sesión.");
        setLoading(false);
        return;
      }

      const { data: currentUser, error: userError } = await supabase
        .from("users")
        .select("id, name, email, is_member, is_owner, is_admin")
        .eq("email", user.email)
        .single();

      if (userError || !currentUser) {
        setError("No se encontró el usuario en la base de datos.");
        setLoading(false);
        return;
      }

      setAppUser(currentUser);

      if (!currentUser.is_owner && !currentUser.is_admin) {
        setError("No tienes permisos para ver este dashboard.");
        setLoading(false);
        return;
      }

      let propsQuery = supabase
        .from("properties")
        .select("id, name, city, owner_user_id");

      if (!currentUser.is_admin) {
        propsQuery = propsQuery.eq("owner_user_id", currentUser.id);
      }

      const { data: props, error: propsError } = await propsQuery;

      if (propsError) {
        setError("Error cargando propiedades del propietario.");
        setLoading(false);
        return;
      }

      const { data: fin, error: finError } = await supabase
        .from("property_financials")
        .select(
          "property_id, theoretical_income, real_income, theoretical_costs, real_costs, myomm_fee, theoretical_profit, real_profit, available_cash, deficit"
        );

      if (finError) {
        setError("Error cargando financieros.");
        setLoading(false);
        return;
      }

      setProperties(props ?? []);
      setFinancials(fin ?? []);
      setLoading(false);
    }

    fetchData();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return <div style={{ padding: "24px" }}>Cargando dashboard del propietario...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "32px", marginBottom: "16px" }}>
          Dashboard Propietario
        </h1>
        <p style={{ color: "crimson", fontWeight: 600 }}>{error}</p>
        <div style={{ marginTop: "16px" }}>
          <a href="/login">Ir a login</a>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
            Dashboard Propietario
          </h1>
          <p style={{ margin: 0 }}>
            Usuario: <strong>{appUser?.name}</strong> ({appUser?.email})
          </p>
        </div>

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

      {properties.length === 0 ? (
        <div>No hay propiedades asignadas a este propietario.</div>
      ) : (
        properties.map((property) => {
          const f = financials.find((item) => item.property_id === property.id);

          return (
            <div
              key={property.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "16px",
                padding: "20px",
                marginBottom: "20px",
                background: "#fff",
                color: "#111",
              }}
            >
              <h2 style={{ marginBottom: "12px" }}>
                {property.name} - {property.city}
              </h2>

              <p>Ingreso teórico: ${f?.theoretical_income ?? 0}</p>
              <p>Ingreso real: ${f?.real_income ?? 0}</p>
              <p>Costos teóricos: ${f?.theoretical_costs ?? 0}</p>
              <p>Costos reales: ${f?.real_costs ?? 0}</p>
              <p>Fee MyOMM: ${f?.myomm_fee ?? 0}</p>
              <p>Utilidad teórica: ${f?.theoretical_profit ?? 0}</p>
              <p>Utilidad real: ${f?.real_profit ?? 0}</p>
              <p>Dinero disponible: ${f?.available_cash ?? 0}</p>
              <p>Déficit: ${f?.deficit ?? 0}</p>
            </div>
          );
        })
      )}
    </div>
  );
}