import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Property = {
  id: string;
  owner_name: string | null;
  owner_email: string | null;
  owner_phone: string | null;
  name: string | null;
  city: string | null;
  country: string | null;
  address: string | null;
  property_type: string | null;
  status: string | null;
  tier: string | null;
  created_at: string;
};

export default async function PostulacionesPage() {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .in("status", ["pending_review", "rejected", "active"])
    .order("created_at", { ascending: false });

  const rows = (data ?? []) as Property[];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f7fb",
        fontFamily: "Arial, sans-serif",
        color: "#111827",
        padding: "32px 24px 60px",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ margin: 0 }}>Postulaciones de propiedades</h1>
            <p style={{ color: "#6b7280", marginTop: "8px" }}>
              Bandeja interna para revisión del comité curador de MyOMM.
            </p>
          </div>

          <Link
            href="/"
            style={{
              textDecoration: "none",
              background: "#111827",
              color: "white",
              padding: "12px 16px",
              borderRadius: "12px",
              fontWeight: 700,
            }}
          >
            Volver al inicio
          </Link>
        </div>

        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#991b1b",
              border: "1px solid #fecaca",
              borderRadius: "16px",
              padding: "16px",
              marginBottom: "20px",
            }}
          >
            Error cargando postulaciones: {error.message}
          </div>
        )}

        <div
          style={{
            background: "white",
            borderRadius: "20px",
            border: "1px solid #e5e7eb",
            overflowX: "auto",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "1200px",
            }}
          >
            <thead>
              <tr style={{ background: "#f9fafb", textAlign: "left" }}>
                <th style={thStyle}>Fecha</th>
                <th style={thStyle}>Propiedad</th>
                <th style={thStyle}>Ciudad</th>
                <th style={thStyle}>Propietario</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Teléfono</th>
                <th style={thStyle}>Estado</th>
                <th style={thStyle}>Ver</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td style={tdStyle} colSpan={8}>
                    No hay postulaciones todavía.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id}>
                    <td style={tdStyle}>
                      {new Date(row.created_at).toLocaleString("es-CO")}
                    </td>
                    <td style={tdStyle}>{row.name}</td>
                    <td style={tdStyle}>{row.city}</td>
                    <td style={tdStyle}>{row.owner_name || "-"}</td>
                    <td style={tdStyle}>{row.owner_email || "-"}</td>
                    <td style={tdStyle}>{row.owner_phone || "-"}</td>
                    <td style={tdStyle}>{row.status || "-"}</td>
                    <td style={tdStyle}>
                      <Link
                        href={`/postulaciones/${row.id}`}
                        style={{
                          textDecoration: "none",
                          background: "#111827",
                          color: "white",
                          padding: "8px 12px",
                          borderRadius: "10px",
                          fontWeight: 700,
                        }}
                      >
                        Revisar
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

const thStyle: React.CSSProperties = {
  padding: "14px 16px",
  borderBottom: "1px solid #e5e7eb",
  fontSize: "13px",
  color: "#374151",
};

const tdStyle: React.CSSProperties = {
  padding: "14px 16px",
  borderBottom: "1px solid #f1f5f9",
  fontSize: "14px",
  verticalAlign: "top",
};