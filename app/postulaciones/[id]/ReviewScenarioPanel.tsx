"use client";

import { useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type TierName = "Oro" | "Plata" | "Bronce";

type Props = {
  propertyId: string;
  adminCost: number;
  staffCost: number;
  servicesCost: number;
  suppliesCost: number;
  reserveFundPercent: number;
  currentTier: string | null;
  currentStatus: string | null;
  currentReviewNotes: string | null;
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

function calculateScenario(
  tier: TierName,
  adminCost: number,
  staffCost: number,
  servicesCost: number,
  suppliesCost: number,
  reserveFundPercent: number
) {
  const membershipValue = MEMBERSHIP_VALUES[tier];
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
    tier,
    membershipValue,
    grossIncome,
    myommFee,
    ownerNetBeforeCosts,
    reserveFundValue,
    fixedCosts,
    estimatedUtility,
    margin,
  };
}

function getTierButtonStyles(tier: TierName, selected: boolean): React.CSSProperties {
  const base: React.CSSProperties = {
    borderRadius: "999px",
    padding: "10px 16px",
    fontWeight: 700,
    border: "1px solid transparent",
    cursor: "pointer",
    fontSize: "14px",
  };

  if (!selected) {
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

export default function ReviewScenarioPanel({
  propertyId,
  adminCost,
  staffCost,
  servicesCost,
  suppliesCost,
  reserveFundPercent,
  currentTier,
  currentStatus,
  currentReviewNotes,
}: Props) {
  const router = useRouter();
  const [selectedTier, setSelectedTier] = useState<TierName>(
    currentTier === "Oro" || currentTier === "Plata" || currentTier === "Bronce"
      ? currentTier
      : "Oro"
  );
  const [notes, setNotes] = useState(currentReviewNotes || "");
  const [saving, setSaving] = useState(false);

  const scenarios = useMemo(() => {
    const all = (["Oro", "Plata", "Bronce"] as TierName[]).map((tier) =>
      calculateScenario(
        tier,
        adminCost,
        staffCost,
        servicesCost,
        suppliesCost,
        reserveFundPercent
      )
    );

    return all.sort((a, b) => b.estimatedUtility - a.estimatedUtility);
  }, [adminCost, staffCost, servicesCost, suppliesCost, reserveFundPercent]);

  const bestScenario = scenarios[0];
  const selectedScenario = scenarios.find((s) => s.tier === selectedTier)!;

  async function approveAs(tier: TierName) {
    setSaving(true);

    const { error } = await supabase
      .from("properties")
      .update({
        status: "active",
        tier,
        review_notes: notes,
        monthly_fee: MEMBERSHIP_VALUES[tier],
      })
      .eq("id", propertyId);

    setSaving(false);

    if (error) {
      alert(`No se pudo aprobar: ${error.message}`);
      return;
    }

    alert(`Propiedad aprobada como ${tier}.`);
    router.refresh();
  }

  async function rejectProperty() {
    setSaving(true);

    const { error } = await supabase
      .from("properties")
      .update({
        status: "rejected",
        review_notes: notes,
      })
      .eq("id", propertyId);

    setSaving(false);

    if (error) {
      alert(`No se pudo rechazar: ${error.message}`);
      return;
    }

    alert("Propiedad rechazada.");
    router.refresh();
  }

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
          Recomendación financiera del comité
        </h2>
        <p style={{ color: "#6b7280", lineHeight: 1.6, margin: 0 }}>
          Este bloque compara Oro, Plata y Bronce con base en 6 posiciones por
          casa y fee MyOMM del 20%.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "20px",
        }}
      >
        <div
          style={{
            background: "#f9fafb",
            border: "1px solid #eef2f7",
            borderRadius: "20px",
            padding: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "16px",
            }}
          >
            {(["Oro", "Plata", "Bronce"] as TierName[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                style={getTierButtonStyles(tier, selectedTier === tier)}
              >
                {tier}
              </button>
            ))}
          </div>

          <div
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "18px",
              padding: "18px",
              display: "grid",
              gap: "10px",
            }}
          >
            <Row label="Nivel simulado" value={selectedScenario.tier} strong />
            <Row
              label="Membresía mensual"
              value={formatCOP(selectedScenario.membershipValue)}
            />
            <Row
              label="Ingreso bruto esperado"
              value={formatCOP(selectedScenario.grossIncome)}
            />
            <Row
              label="Fee MyOMM (20%)"
              value={formatCOP(selectedScenario.myommFee)}
            />
            <Row
              label="Ingreso propietario antes de costos"
              value={formatCOP(selectedScenario.ownerNetBeforeCosts)}
              strong
            />

            <div
              style={{
                height: "1px",
                background: "#e5e7eb",
                margin: "8px 0",
              }}
            />

            <Row
              label={`Fondo de reserva (${reserveFundPercent}%)`}
              value={formatCOP(selectedScenario.reserveFundValue)}
            />
            <Row
              label="Costos fijos totales"
              value={formatCOP(selectedScenario.fixedCosts)}
            />
            <Row
              label="Utilidad estimada"
              value={formatCOP(selectedScenario.estimatedUtility)}
              strong
            />
            <Row
              label="Margen estimado"
              value={`${selectedScenario.margin.toFixed(1)}%`}
              strong
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gap: "16px",
          }}
        >
          <div
            style={{
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              borderRadius: "18px",
              padding: "18px",
            }}
          >
            <div style={{ color: "#1d4ed8", fontSize: "13px", marginBottom: "8px" }}>
              Nivel más rentable
            </div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#111827" }}>
              {bestScenario.tier}
            </div>
            <div style={{ marginTop: "10px", color: "#374151", lineHeight: 1.5 }}>
              Utilidad estimada:
              <strong> {formatCOP(bestScenario.estimatedUtility)}</strong>
            </div>
            <div style={{ color: "#374151", lineHeight: 1.5 }}>
              Margen estimado:
              <strong> {bestScenario.margin.toFixed(1)}%</strong>
            </div>
          </div>

          <div
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "18px",
              padding: "18px",
              display: "grid",
              gap: "12px",
            }}
          >
            <div>
              <div style={{ color: "#6b7280", fontSize: "13px" }}>
                Estado actual
              </div>
              <div style={{ fontWeight: 700, fontSize: "18px" }}>
                {currentStatus || "Sin estado"}
              </div>
            </div>

            <div>
              <div style={{ color: "#6b7280", fontSize: "13px" }}>
                Nivel actual
              </div>
              <div style={{ fontWeight: 700, fontSize: "18px" }}>
                {currentTier || "Sin definir"}
              </div>
            </div>

            <label style={{ display: "grid", gap: "8px" }}>
              <span style={{ fontWeight: 700 }}>Notas internas del comité</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={5}
                style={{
                  padding: "14px",
                  border: "1px solid #d1d5db",
                  borderRadius: "12px",
                  fontSize: "15px",
                  background: "white",
                  resize: "vertical",
                }}
              />
            </label>

            <div style={{ display: "grid", gap: "10px" }}>
              <button
                type="button"
                onClick={() => approveAs("Oro")}
                disabled={saving}
                style={approveButton("#a16207")}
              >
                {saving ? "Guardando..." : "Aprobar como Oro"}
              </button>

              <button
                type="button"
                onClick={() => approveAs("Plata")}
                disabled={saving}
                style={approveButton("#374151")}
              >
                {saving ? "Guardando..." : "Aprobar como Plata"}
              </button>

              <button
                type="button"
                onClick={() => approveAs("Bronce")}
                disabled={saving}
                style={approveButton("#92400e")}
              >
                {saving ? "Guardando..." : "Aprobar como Bronce"}
              </button>

              <button
                type="button"
                onClick={rejectProperty}
                disabled={saving}
                style={{
                  background: "#b91c1c",
                  color: "white",
                  border: "none",
                  borderRadius: "14px",
                  padding: "14px 18px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {saving ? "Guardando..." : "Rechazar propiedad"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#fafafa",
          border: "1px solid #e5e7eb",
          borderRadius: "18px",
          padding: "18px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Comparativo rápido</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "14px",
          }}
        >
          {scenarios.map((scenario) => (
            <div
              key={scenario.tier}
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "16px",
                padding: "16px",
              }}
            >
              <div style={{ fontWeight: 800, fontSize: "22px", marginBottom: "10px" }}>
                {scenario.tier}
              </div>
              <div style={{ color: "#6b7280", fontSize: "13px" }}>
                Utilidad estimada
              </div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: "28px",
                  marginTop: "6px",
                  color: scenario.estimatedUtility >= 0 ? "#166534" : "#b91c1c",
                }}
              >
                {formatCOP(scenario.estimatedUtility)}
              </div>
              <div style={{ color: "#6b7280", marginTop: "8px" }}>
                Margen: <strong>{scenario.margin.toFixed(1)}%</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
        padding: "5px 0",
        fontWeight: strong ? 700 : 400,
      }}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function approveButton(color: string): React.CSSProperties {
  return {
    background: color,
    color: "white",
    border: "none",
    borderRadius: "14px",
    padding: "14px 18px",
    fontWeight: 700,
    cursor: "pointer",
  };
}