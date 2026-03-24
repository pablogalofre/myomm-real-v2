import { supabase } from "@/lib/supabase";
import Link from "next/link";

type MembershipRequest = {
  id: string;
  plan: string;
  first_name: string;
  last_name: string;
  address: string;
  city: string;
  email: string;
  phone: string;
  family_group_size: number;
  birth_date: string;
  company_name: string | null;
  accepted_terms: boolean;
  status: string;
  created_at: string;
};

export default async function SolicitudesPage() {
  const { data, error } = await supabase
    .from("membership_requests")
    .select("*")
    .order("created_at", { ascending: false });

  const rows = (data ?? []) as MembershipRequest[];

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
            gap: "16px",
            marginBottom: "24px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ margin: 0 }}>Solicitudes de membresía</h1>
            <p style={{ color: "#6b7280", marginTop: "8px" }}>
              Revisión interna de interesados en MyOMM.
            </p>
          </div>

          <Link
            href="/membresias"
            style={{
              textDecoration: "none",
              background: "#111827",
              color: "white",
              padding: "12px 16px",
              borderRadius: "12px",
              fontWeight: 700,
            }}
          >
            Volver a membresías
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
            Error cargando solicitudes: {error.message}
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
              minWidth: "1100px",
            }}
          >
            <thead>
              <tr style={{ background: "#f9fafb", textAlign: "left" }}>
                <th style={thStyle}>Fecha</th>
                <th style={thStyle}>Plan</th>
                <th style={thStyle}>Nombre</th>
                <th style={thStyle}>Ciudad</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Teléfono</th>
                <th style={thStyle}>Grupo familiar</th>
                <th style={thStyle}>Nacimiento</th>
                <th style={thStyle}>Empresa</th>
                <th style={thStyle}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td style={tdStyle} colSpan={10}>
                    No hay solicitudes todavía.
                  </td>
                </tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id}>
                    <td style={tdStyle}>
                      {new Date(row.created_at).toLocaleString("es-CO")}
                    </td>
                    <td style={tdStyle}>{row.plan}</td>
                    <td style={tdStyle}>
                      {row.first_name} {row.last_name}
                    </td>
                    <td style={tdStyle}>{row.city}</td>
                    <td style={tdStyle}>{row.email}</td>
                    <td style={tdStyle}>{row.phone}</td>
                    <td style={tdStyle}>{row.family_group_size}</td>
                    <td style={tdStyle}>{row.birth_date}</td>
                    <td style={tdStyle}>{row.company_name || "-"}</td>
                    <td style={tdStyle}>{row.status}</td>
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