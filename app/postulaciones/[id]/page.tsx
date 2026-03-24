import Link from "next/link";
import { supabase } from "@/lib/supabase";
import ReviewScenarioPanel from "./ReviewScenarioPanel";

type PropertyRow = {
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
  monthly_fee: number | null;
  admin_cost: number | null;
  staff_cost: number | null;
  services_cost: number | null;
  supplies_cost: number | null;
  reserve_fund_percent: number | null;
  review_notes: string | null;
};

type PropertyImage = {
  id: string;
  image_url: string;
  sort_order: number | null;
};

function formatCOP(value: number | null) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value ?? 0);
}

export default async function RevisionPostulacionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: propertyData } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .single();

  const { data: imageData } = await supabase
    .from("property_images")
    .select("*")
    .eq("property_id", id)
    .order("sort_order", { ascending: true });

  const property = propertyData as PropertyRow | null;
  const images = (imageData ?? []) as PropertyImage[];

  if (!property) {
    return (
      <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
        Postulación no encontrada.
      </main>
    );
  }

  const adminCost = Number(property.admin_cost || 0);
  const staffCost = Number(property.staff_cost || 0);
  const servicesCost = Number(property.services_cost || 0);
  const suppliesCost = Number(property.supplies_cost || 0);
  const reserveFundPercent = Number(property.reserve_fund_percent || 0);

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
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gap: "24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ margin: 0 }}>Revisión de postulación</h1>
            <p style={{ color: "#6b7280", marginTop: "8px" }}>
              {property.name} · {property.city}, {property.country}
            </p>
          </div>

          <Link
            href="/postulaciones"
            style={{
              textDecoration: "none",
              background: "white",
              color: "#111827",
              border: "1px solid #d1d5db",
              borderRadius: "12px",
              padding: "12px 16px",
              fontWeight: 700,
            }}
          >
            Volver a postulaciones
          </Link>
        </div>

        <section
          style={{
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "24px",
            padding: "24px",
          }}
        >
          <h2 style={{ marginTop: 0 }}>Fotos enviadas</h2>

          {images.length === 0 ? (
            <div style={{ color: "#6b7280" }}>No hay fotos cargadas.</div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
              }}
            >
              {images.map((img) => (
                <img
                  key={img.id}
                  src={img.image_url}
                  alt="Foto propiedad"
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "16px",
                    display: "block",
                  }}
                />
              ))}
            </div>
          )}
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <section style={panelStyle}>
            <h2 style={{ marginTop: 0 }}>Datos del propietario</h2>
            <div style={infoGrid}>
              <Info label="Nombre" value={property.owner_name || "-"} />
              <Info label="Email" value={property.owner_email || "-"} />
              <Info label="Teléfono" value={property.owner_phone || "-"} />
            </div>
          </section>

          <section style={panelStyle}>
            <h2 style={{ marginTop: 0 }}>Datos de la propiedad</h2>
            <div style={infoGrid}>
              <Info label="Nombre" value={property.name || "-"} />
              <Info label="Ciudad" value={property.city || "-"} />
              <Info label="País" value={property.country || "-"} />
              <Info label="Dirección" value={property.address || "-"} />
              <Info label="Tipo" value={property.property_type || "-"} />
              <Info label="Estado" value={property.status || "-"} />
            </div>
          </section>
        </div>

        <section style={panelStyle}>
          <h2 style={{ marginTop: 0 }}>Vista financiera base cargada por el propietario</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px" }}>
            <div>
              <FinancialRow label="Ingreso estimado actual" value={formatCOP(property.monthly_fee)} />
              <FinancialRow label="Administración" value={formatCOP(property.admin_cost)} />
              <FinancialRow label="Staff" value={formatCOP(property.staff_cost)} />
            </div>

            <div>
              <FinancialRow label="Servicios" value={formatCOP(property.services_cost)} />
              <FinancialRow label="Insumos" value={formatCOP(property.supplies_cost)} />
              <FinancialRow
                label={`Reserva (${reserveFundPercent}%)`}
                value={`${reserveFundPercent}%`}
              />
            </div>
          </div>
        </section>

        <ReviewScenarioPanel
          propertyId={property.id}
          adminCost={adminCost}
          staffCost={staffCost}
          servicesCost={servicesCost}
          suppliesCost={suppliesCost}
          reserveFundPercent={reserveFundPercent}
          currentTier={property.tier}
          currentStatus={property.status}
          currentReviewNotes={property.review_notes}
        />
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "#f9fafb",
        border: "1px solid #eef2f7",
        borderRadius: "14px",
        padding: "14px",
      }}
    >
      <div style={{ color: "#6b7280", fontSize: "12px", marginBottom: "6px" }}>{label}</div>
      <div style={{ fontWeight: 700 }}>{value}</div>
    </div>
  );
}

function FinancialRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: "12px",
        padding: "8px 0",
      }}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

const panelStyle: React.CSSProperties = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: "24px",
  padding: "24px",
};

const infoGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "12px",
};