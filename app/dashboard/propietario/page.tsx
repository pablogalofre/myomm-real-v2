"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Financial = {
  property_id: string;
  income_teorico: number;
  income_real: number;
  costos: number;
};

type Property = {
  id: string;
  name: string;
  city: string;
};

export default function DashboardPropietario() {
  const [financials, setFinancials] = useState<Financial[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);

      // Traer propiedades
      const { data: props } = await supabase
        .from("properties")
        .select("id, name, city");

      // Traer financieros
      const { data: fin } = await supabase
        .from("property_financials")
        .select("*");

      if (props) setProperties(props);
      if (fin) setFinancials(fin);

      setLoading(false);
    }

    fetchData();
  }, []);

  if (loading) return <div>Cargando dashboard...</div>;

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Dashboard Propietario
      </h1>

      {properties.map((p) => {
        const f = financials.find(
          (fin) => fin.property_id === p.id
        );

        return (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "16px",
              borderRadius: "12px",
              marginBottom: "16px",
            }}
          >
            <h2>{p.name} - {p.city}</h2>

            <p>Ingreso teórico: ${f?.income_teorico || 0}</p>
            <p>Ingreso real: ${f?.income_real || 0}</p>
            <p>Costos: ${f?.costos || 0}</p>

            <p style={{ fontWeight: "bold" }}>
              Balance:
              ${(f?.income_real || 0) - (f?.costos || 0)}
            </p>
          </div>
        );
      })}
    </div>
  );
}