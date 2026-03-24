import Link from "next/link";
import { supabase } from "@/lib/supabase";

type PropertyImage = {
  property_id: string;
  image_url: string;
  sort_order: number | null;
};

function getTierBadgeStyles(tier: string | null) {
  if (tier === "Oro") {
    return {
      background: "#fef3c7",
      color: "#92400e",
      border: "1px solid #fcd34d",
    };
  }

  if (tier === "Plata") {
    return {
      background: "#f3f4f6",
      color: "#374151",
      border: "1px solid #d1d5db",
    };
  }

  return {
    background: "#fce7f3",
    color: "#9d174d",
    border: "1px solid #f9a8d4",
  };
}

function getMembershipText(tier: string | null) {
  if (tier === "Oro") return "Membresía Oro";
  if (tier === "Plata") return "Membresía Plata";
  return "Membresía Bronce";
}

export default async function Home() {
  const [{ data: properties, error }, { data: images }] = await Promise.all([
    supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("property_images")
      .select("property_id, image_url, sort_order")
      .order("sort_order", { ascending: true }),
  ]);

  const imageMap: Record<string, string> = {};

  (images as PropertyImage[] | null)?.forEach((img) => {
    if (!imageMap[img.property_id]) {
      imageMap[img.property_id] = img.image_url;
    }
  });

  const totalProperties = properties?.length ?? 0;
  const activeProperties =
    properties?.filter((p) => p.status === "active").length ?? 0;

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f6f7fb",
        fontFamily: "Arial, sans-serif",
        color: "#111827",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "32px 24px 60px",
        }}
      >
        <section
          style={{
            background: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
            color: "white",
            borderRadius: "28px",
            padding: "42px",
            marginBottom: "28px",
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr",
            gap: "24px",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "13px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#cbd5e1",
                marginBottom: "12px",
              }}
            >
              MYOMM CLUB
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "52px",
                lineHeight: 1.05,
                maxWidth: "700px",
              }}
            >
              Un ecosistema curado de propiedades y membresías premium
            </h1>

            <p
              style={{
                margin: "16px 0 0",
                color: "#cbd5e1",
                fontSize: "18px",
                lineHeight: 1.5,
                maxWidth: "700px",
              }}
            >
              Solo las propiedades aprobadas por MyOMM forman parte del catálogo
              público, pero aquí puedes seguir viendo el inventario mientras
              ajustamos el flujo interno.
            </p>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                marginTop: "24px",
              }}
            >
              <Link href="/create" style={whiteButton}>
                + Postular propiedad
              </Link>

              <Link href="/membresias" style={ghostButton}>
                Ver membresías
              </Link>
            </div>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "22px",
              padding: "24px",
              display: "grid",
              gap: "16px",
            }}
          >
            <div>
              <div style={{ color: "#94a3b8", fontSize: "13px" }}>
                Propiedades registradas
              </div>
              <div style={{ fontSize: "36px", fontWeight: 800, marginTop: "6px" }}>
                {totalProperties}
              </div>
            </div>

            <div>
              <div style={{ color: "#94a3b8", fontSize: "13px" }}>
                Propiedades activas
              </div>
              <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "6px" }}>
                {activeProperties}
              </div>
            </div>

            <div>
              <div style={{ color: "#94a3b8", fontSize: "13px" }}>
                Niveles disponibles
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700, marginTop: "6px" }}>
                Oro · Plata · Bronce
              </div>
            </div>
          </div>
        </section>

        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#991b1b",
              border: "1px solid #fecaca",
              borderRadius: "16px",
              padding: "16px 18px",
              marginBottom: "24px",
            }}
          >
            Error cargando propiedades: {error.message}
          </div>
        )}

        <section style={{ marginBottom: "18px" }}>
          <h2 style={{ margin: 0, fontSize: "34px" }}>Propiedades</h2>
          <p style={{ margin: "8px 0 0", color: "#6b7280", fontSize: "17px" }}>
            Vista general del portafolio MyOMM.
          </p>
        </section>

        {!properties || properties.length === 0 ? (
          <div
            style={{
              background: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "24px",
              padding: "40px",
              textAlign: "center",
              color: "#6b7280",
            }}
          >
            Aún no hay propiedades registradas.
          </div>
        ) : (
          <section
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {properties.map((p) => {
              const cover = imageMap[p.id];
              const tierStyles = getTierBadgeStyles(p.tier);

              return (
                <Link
                  key={p.id}
                  href={`/properties/${p.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <article
                    style={{
                      background: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "24px",
                      overflow: "hidden",
                      boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
                    }}
                  >
                    {cover ? (
                      <img
                        src={cover}
                        alt={p.name}
                        style={{
                          width: "100%",
                          height: "230px",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          height: "230px",
                          background:
                            "linear-gradient(135deg, #dbeafe 0%, #e9d5ff 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#334155",
                          fontWeight: 700,
                          fontSize: "24px",
                        }}
                      >
                        {p.name}
                      </div>
                    )}

                    <div style={{ padding: "22px" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "start",
                          gap: "12px",
                          marginBottom: "12px",
                        }}
                      >
                        <div>
                          <h3 style={{ margin: 0, fontSize: "34px", lineHeight: 1.05 }}>
                            {p.name}
                          </h3>
                          <p
                            style={{
                              margin: "8px 0 0",
                              color: "#6b7280",
                              fontSize: "17px",
                            }}
                          >
                            {p.city}, {p.country}
                          </p>
                        </div>

                        <span
                          style={{
                            background:
                              p.status === "active" ? "#dcfce7" : "#fef3c7",
                            color:
                              p.status === "active" ? "#166534" : "#92400e",
                            padding: "7px 10px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 700,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {p.status || "draft"}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          flexWrap: "wrap",
                          marginBottom: "16px",
                        }}
                      >
                        <span
                          style={{
                            ...tierStyles,
                            padding: "7px 12px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 700,
                          }}
                        >
                          {getMembershipText(p.tier)}
                        </span>

                        <span
                          style={{
                            background: "#f3f4f6",
                            color: "#374151",
                            border: "1px solid #e5e7eb",
                            padding: "7px 12px",
                            borderRadius: "999px",
                            fontSize: "12px",
                            fontWeight: 700,
                          }}
                        >
                          {p.property_type || "Casa"}
                        </span>
                      </div>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "14px",
                          marginBottom: "18px",
                        }}
                      >
                        <InfoBox label="Nivel" value={p.tier || "Sin definir"} />
                        <InfoBox
                          label="Ubicación"
                          value={p.address || "Sin dirección"}
                        />
                      </div>

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <div style={{ color: "#6b7280", fontSize: "14px" }}>
                          Ver detalle completo
                        </div>

                        <span
                          style={{
                            background: "#111827",
                            color: "white",
                            padding: "10px 14px",
                            borderRadius: "12px",
                            fontWeight: 700,
                            fontSize: "14px",
                          }}
                        >
                          Entrar
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}

function InfoBox({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        background: "#f9fafb",
        border: "1px solid #eef2f7",
        borderRadius: "16px",
        padding: "14px",
      }}
    >
      <div style={{ color: "#6b7280", fontSize: "12px", marginBottom: "8px" }}>
        {label}
      </div>
      <div
        style={{
          fontWeight: 700,
          color: "#111827",
          fontSize: "16px",
          lineHeight: 1.3,
        }}
      >
        {value}
      </div>
    </div>
  );
}

const whiteButton: React.CSSProperties = {
  textDecoration: "none",
  background: "white",
  color: "#111827",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
};

const ghostButton: React.CSSProperties = {
  textDecoration: "none",
  background: "transparent",
  color: "white",
  padding: "14px 18px",
  borderRadius: "14px",
  fontWeight: 700,
  border: "1px solid rgba(255,255,255,0.2)",
};