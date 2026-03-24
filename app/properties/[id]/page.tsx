import Link from "next/link";
import { supabase } from "@/lib/supabase";
import MembershipScenarioCalculator from "./MembershipScenarioCalculator";

function formatCOP(value: number | null) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value ?? 0);
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: property, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .single();

  const { data: images } = await supabase
    .from("property_images")
    .select("*")
    .eq("property_id", id)
    .order("sort_order", { ascending: true });

  if (error || !property) {
    return (
      <main
        style={{
          padding: "40px",
          fontFamily: "Arial, sans-serif",
          color: "#111827",
        }}
      >
        <h1>Propiedad no encontrada</h1>
        <p>{error?.message}</p>
        <Link href="/" style={{ color: "#111827" }}>
          Volver
        </Link>
      </main>
    );
  }

  const coverImage =
    images && images.length > 0 ? images[0].image_url : null;

  const adminCost = Number(property.admin_cost || 0);
  const staffCost = Number(property.staff_cost || 0);
  const servicesCost = Number(property.services_cost || 0);
  const suppliesCost = Number(property.supplies_cost || 0);
  const reserveFundPercent = Number(property.reserve_fund_percent || 0);

  const reserveValue =
    Number(property.monthly_fee || 0) * (reserveFundPercent / 100);

  const totalFixedCosts =
    adminCost + staffCost + servicesCost + suppliesCost + reserveValue;

  const estimatedUtility =
    Number(property.monthly_fee || 0) - totalFixedCosts;

  const estimatedMargin =
    Number(property.monthly_fee || 0) > 0
      ? (estimatedUtility / Number(property.monthly_fee || 0)) * 100
      : 0;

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
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "grid",
          gap: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
            alignItems: "start",
          }}
        >
          <div>
            <h1 style={{ margin: 0 }}>{property.name}</h1>
            <p style={{ color: "#6b7280", marginTop: "8px", fontSize: "18px" }}>
              {property.city}, {property.country}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <Link href="/" style={secondaryLink}>
              Volver
            </Link>

            <Link
              href={`/properties/${property.id}/edit`}
              style={primaryLink}
            >
              Editar
            </Link>
          </div>
        </div>

        <section
          style={{
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "24px",
            padding: "24px",
          }}
        >
          {coverImage ? (
            <img
              src={coverImage}
              alt={property.name}
              style={{
                width: "100%",
                height: "420px",
                objectFit: "cover",
                borderRadius: "20px",
                display: "block",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "420px",
                borderRadius: "20px",
                background: "linear-gradient(135deg, #dbeafe 0%, #e9d5ff 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "24px",
                color: "#334155",
              }}
            >
              Vista de la propiedad
            </div>
          )}
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "18px",
          }}
        >
          <InfoCard label="Nivel de membresía" value={property.tier || "Sin definir"} />
          <InfoCard label="Tipo de propiedad" value={property.property_type || "Casa"} />
          <InfoCard label="Ciudad" value={property.city || "-"} />
          <InfoCard label="Ubicación" value={property.country || "-"} />
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "24px",
          }}
        >
          <div
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "24px",
              padding: "24px",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Resumen de la propiedad</h2>

            <PropertyRow label="Dirección" value={property.address || "-"} />
            <PropertyRow label="Ciudad" value={property.city || "-"} />
            <PropertyRow label="País" value={property.country || "-"} />
            <PropertyRow label="Nivel" value={property.tier || "Sin definir"} />
            <PropertyRow label="Tipo" value={property.property_type || "-"} />
            <PropertyRow label="Status" value={property.status || "-"} />
          </div>

          <div
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "24px",
              padding: "24px",
            }}
          >
            <h2 style={{ marginTop: 0 }}>Vista financiera interna actual</h2>

            <FinancialRow
              label="Ingreso estimado"
              value={formatCOP(Number(property.monthly_fee || 0))}
            />
            <FinancialRow label="Administración" value={formatCOP(adminCost)} />
            <FinancialRow label="Empleada / staff" value={formatCOP(staffCost)} />
            <FinancialRow label="Servicios" value={formatCOP(servicesCost)} />
            <FinancialRow label="Insumos" value={formatCOP(suppliesCost)} />
            <FinancialRow
              label={`Fondo de reserva (${reserveFundPercent}%)`}
              value={formatCOP(reserveValue)}
            />

            <div
              style={{
                height: "1px",
                background: "#e5e7eb",
                margin: "14px 0",
              }}
            />

            <FinancialRow
              label="Utilidad estimada"
              value={formatCOP(estimatedUtility)}
              strong
            />
            <FinancialRow
              label="Margen estimado"
              value={`${estimatedMargin.toFixed(1)}%`}
              strong
            />
          </div>
        </section>

        <MembershipScenarioCalculator
          approvedTier={property.tier}
          adminCost={adminCost}
          staffCost={staffCost}
          servicesCost={servicesCost}
          suppliesCost={suppliesCost}
          reserveFundPercent={reserveFundPercent}
        />
      </div>
    </main>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "20px",
        padding: "20px",
      }}
    >
      <div style={{ color: "#6b7280", fontSize: "14px", marginBottom: "10px" }}>
        {label}
      </div>
      <div style={{ fontSize: "28px", fontWeight: 800 }}>{value}</div>
    </div>
  );
}

function PropertyRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div style={{ marginBottom: "14px", lineHeight: 1.5 }}>
      <strong>{label}:</strong> {value}
    </div>
  );
}

function FinancialRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: "12px",
        padding: "8px 0",
        fontWeight: strong ? 700 : 400,
      }}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

const secondaryLink: React.CSSProperties = {
  textDecoration: "none",
  background: "white",
  color: "#111827",
  border: "1px solid #d1d5db",
  borderRadius: "14px",
  padding: "14px 18px",
  fontWeight: 700,
  fontSize: "15px",
};

const primaryLink: React.CSSProperties = {
  textDecoration: "none",
  background: "#111827",
  color: "white",
  borderRadius: "14px",
  padding: "14px 18px",
  fontWeight: 700,
  fontSize: "15px",
};