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

const OWNER_EMAIL = "propietario@myomm.co";

export default function DashboardPropietarioPage() {
  const [financials, setFinancials] = useState<Financial[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError("");

      // 1) Buscar el usuario propietario por email
      const { data: ownerUser, error: ownerError } = await supabase
        .from("users")
        .select("id, email, is_owner")
        .eq("email", OWNER_EMAIL)
        .single();

      if (ownerError || !ownerUser) {
        setError("No se encontró el propietario.");
        setLoading(false);
        return;
      }

      if (!ownerUser.is_owner) {
        setError("El usuario encontrado no tiene rol de propietario.");
        setLoading(false);
        return;
      }

      // 2) Traer solo las propiedades de ese propietario
      const { data: props, error: propsError } = await supabase
        .from("properties")
        .select("id, name, city, owner_user_id")
        .eq("owner_user_id", ownerUser.id);

      if (propsError) {
        setError("Error cargando propiedades del propietario.");
        setLoading(false);
        return;
      }

      // 3) Traer los financieros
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

  if (loading) {
    return <div style={{ padding: "24px" }}>Cargando dashboard del propietario...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "24px", color: "red", fontWeight: 600 }}>
        {error}
      </div>
    );
  }

  return (
    <div style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "24px" }}>
        Dashboard Propietario
      </h1>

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