"use client";

import { useMemo, useState } from "react";

type TierName = "Oro" | "Plata" | "Bronce";

type Props = {
  approvedTier: string | null;
  adminCost: number;
  staffCost: number;
  servicesCost: number;
  suppliesCost: number;
  reserveFundPercent: number;
};

const MEMBERSHIP_VALUES: Record<TierName, number> = {
  Oro: 4000000,
  Plata: 2850000,
  Bronce: 600000,
};

const POSITIONS_PER_PROPERTY = 6;
const MYOMM_FEE_PERCENT = 0.2;

function formatCOP(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

function getTierStyles(tier: TierName, active: boolean): React.CSSProperties {
  const base: React.CSSProperties = {
    borderRadius: "999px",
    padding: "10px 16px",
    fontWeight: 700,
    border: "1px solid transparent",
    cursor: "pointer",
    fontSize: "14px",
  };

  if (!active) {
    return {
      ...base,
      background: "#f3f4f6",
      color: "#374151",
      border: "1px solid #e5e7eb",
    };
  }

  if (tier === "Oro") {
    return {
      ...base,
      background: "#fef3c7",
      color: "#92400e",
      border: "1px solid #fcd34d",
    };
  }

  if (tier === "Plata") {
    return {
      ...base,
      background: "#e5e7eb",
      color: "#111827",
      border: "1px solid #9ca3af",
    };
  }

  return {
    ...base,
    background: "#fde68a",
    color: "#92400e",
    border: "1px solid #f59e0b",
  };
}

export default function MembershipScenarioCalculator({
  approvedTier,
  adminCost,
  staffCost,
  servicesCost,
  suppliesCost,
  reserveFundPercent,
}: Props) {
  const initialTier: TierName =
    approvedTier === "Oro" || approvedTier === "Plata" || approvedTier === "Bronce"
      ? approvedTier
      : "Oro";

  const [selectedTier, setSelectedTier] = useState<TierName>(initialTier);

  const result = useMemo(() => {
    const membershipValue = MEMBERSHIP_VALUES[selectedTier];
    const grossIncome = membershipValue * POSITIONS_PER_PROPERTY;
    const myommFee = grossIncome * MYOMM_FEE_PERCENT;
    const ownerNetBeforeCosts = grossIncome - myommFee;

    const reserveFundValue = grossIncome * (reserveFundPercent / 100);
    const fixedCosts =
      adminCost + staffCost + servicesCost + suppliesCost + reserveFundValue;

    const estimatedUtility = ownerNetBeforeCosts - fixedCosts;
    const margin =
      ownerNetBeforeCosts > 0
        ? (estimatedUtility / ownerNetBeforeCosts) * 100
        : 0;

    return {
      membershipValue,
      grossIncome,
      myommFee,
      ownerNetBeforeCosts,
      reserveFundValue,
      fixedCosts,
      estimatedUtility,
      margin,
    };
  }, [
    selectedTier,
    adminCost,
    staffCost,
    servicesCost,
    suppliesCost,
    reserveFundPercent,
  ]);

  return (
    <section
      style={{
        background: "white",
        border: "1px solid #e5e7eb",
        borderRadius: "24px",
        padding: "24px",
        display: "grid",
        gap: "20px",
      }}
    >
      <div>
        <h2 style={{ marginTop: 0, marginBottom: "8px" }}>
          Escenarios de utilidad por membresía
        </h2>
        <p style={{ color: "#6b7280", lineHeight: 1.6, margin: 0 }}>
          Haz click en Oro, Plata o Bronce para recalcular la utilidad esperada
          real de la propiedad, teniendo en cuenta 6 posiciones y el fee MyOMM
          del 20%.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        {(["Oro", "Plata", "Bronce"] as TierName[]).map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => setSelectedTier(tier)}
            style={getTierStyles(tier, selectedTier === tier)}
          >
            {tier}
          </button>
        ))}
      </div>

      <div
        style={{
          background: "#f9fafb",
          border: "1px solid #eef2f7",
          borderRadius: "20px",
          padding: "20px",
          display: "grid",
          gap: "18px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "14px",
          }}
        >
          <MetricCard
            label="Membresía mensual"
            value={formatCOP(result.membershipValue)}
          />
          <MetricCard
            label="Posiciones por casa"
            value={String(POSITIONS_PER_PROPERTY)}
          />
          <MetricCard
            label="Ingreso bruto esperado"
            value={formatCOP(result.grossIncome)}
          />
          <MetricCard
            label="Fee MyOMM 20%"
            value={formatCOP(result.myommFee)}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "18px",
          }}
        >
          <div
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "18px",
              padding: "18px",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Flujo para el propietario</h3>

            <Row
              label="Ingreso bruto por 6 posiciones"
              value={formatCOP(result.grossIncome)}
            />
            <Row
              label="Menos fee MyOMM (20%)"
              value={`- ${formatCOP(result.myommFee)}`}
            />
            <Row
              label="Ingreso neto propietario antes de costos"
              value={formatCOP(result.ownerNetBeforeCosts)}
              strong
            />

            <div
              style={{
                height: "1px",
                background: "#e5e7eb",
                margin: "14px 0",
              }}
            />

            <Row label="Administración" value={formatCOP(adminCost)} />
            <Row label="Staff" value={formatCOP(staffCost)} />
            <Row label="Servicios" value={formatCOP(servicesCost)} />
            <Row label="Insumos" value={formatCOP(suppliesCost)} />
            <Row
              label={`Fondo de reserva (${reserveFundPercent}%)`}
              value={formatCOP(result.reserveFundValue)}
            />

            <div
              style={{
                height: "1px",
                background: "#e5e7eb",
                margin: "14px 0",
              }}
            />

            <Row
              label="Costos fijos totales"
              value={formatCOP(result.fixedCosts)}
              strong
            />
          </div>

          <div
            style={{
              background:
                result.estimatedUtility >= 0 ? "#f0fdf4" : "#fef2f2",
              border:
                result.estimatedUtility >= 0
                  ? "1px solid #bbf7d0"
                  : "1px solid #fecaca",
              borderRadius: "18px",
              padding: "18px",
              display: "grid",
              gap: "14px",
              alignContent: "start",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 0 }}>
              Resultado esperado
            </h3>

            <div>
              <div style={{ color: "#6b7280", fontSize: "13px" }}>
                Nivel simulado
              </div>
              <div style={{ fontSize: "28px", fontWeight: 800 }}>
                {selectedTier}
              </div>
            </div>

            <div>
              <div style={{ color: "#6b7280", fontSize: "13px" }}>
                Utilidad mensual estimada
              </div>
              <div
                style={{
                  fontSize: "34px",
                  fontWeight: 800,
                  color:
                    result.estimatedUtility >= 0 ? "#166534" : "#b91c1c",
                }}
              >
                {formatCOP(result.estimatedUtility)}
              </div>
            </div>

            <div>
              <div style={{ color: "#6b7280", fontSize: "13px" }}>
                Margen estimado
              </div>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color:
                    result.estimatedUtility >= 0 ? "#166534" : "#b91c1c",
                }}
              >
                {result.margin.toFixed(1)}%
              </div>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.75)",
                borderRadius: "14px",
                padding: "12px 14px",
                fontSize: "14px",
                lineHeight: 1.5,
                color: "#374151",
              }}
            >
              {result.estimatedUtility >= 0
                ? "Este nivel podría ser financieramente viable para el propietario bajo la estructura actual de costos."
                : "Con esta estructura de costos, este nivel generaría pérdida mensual para el propietario."}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({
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
        borderRadius: "16px",
        padding: "16px",
      }}
    >
      <div style={{ color: "#6b7280", fontSize: "12px", marginBottom: "8px" }}>
        {label}
      </div>
      <div style={{ fontWeight: 800, fontSize: "22px", lineHeight: 1.2 }}>
        {value}
      </div>
    </div>
  );
}

function Row({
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
        padding: "6px 0",
        fontWeight: strong ? 700 : 400,
      }}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}