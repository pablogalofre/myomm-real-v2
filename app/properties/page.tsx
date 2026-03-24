"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

type Property = {
  id: string;
  name: string;
  city: string;
  country: string;
};

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProperties() {
      const { data, error } = await supabase
        .from("properties")
        .select("id, name, city, country")
        .order("name", { ascending: true });

      if (!error && data) {
        setProperties(data);
      }

      setLoading(false);
    }

    loadProperties();
  }, []);

  return (
    <main
      style={{
        maxWidth: "1180px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      <section style={{ marginBottom: "30px" }}>
        <h1
          style={{
            fontSize: "40px",
            fontWeight: 800,
            marginBottom: "12px",
          }}
        >
          Propiedades MyOMM
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
            maxWidth: "760px",
          }}
        >
          Explora una selección de propiedades premium dentro del ecosistema
          MyOMM. Estas propiedades hacen parte de una red curada para miembros y
          propietarios.
        </p>
      </section>

      {loading ? (
        <p>Cargando propiedades...</p>
      ) : properties.length === 0 ? (
        <div
          style={{
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "16px",
            padding: "24px",
          }}
        >
          No hay propiedades disponibles todavía.
        </div>
      ) : (
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {properties.map((property) => (
            <article
              key={property.id}
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "16px",
                padding: "20px",
                display: "grid",
                gap: "12px",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  {property.name}
                </h3>

                <p style={{ color: "#6b7280", margin: 0 }}>
                  {property.city}, {property.country}
                </p>
              </div>

              <div>
                <Link href="/" style={buttonStyle}>
                  Ver más
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

const buttonStyle: React.CSSProperties = {
  display: "inline-block",
  textDecoration: "none",
  background: "#111827",
  color: "white",
  padding: "10px 14px",
  borderRadius: "10px",
  fontWeight: 700,
};