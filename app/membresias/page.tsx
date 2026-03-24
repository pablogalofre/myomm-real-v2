import Link from "next/link";

const plans = [
  {
    name: "Oro",
    price: "$4.000.000",
    color: {
      background: "#fef3c7",
      border: "#fcd34d",
      text: "#92400e",
    },
    description:
      "Acceso al nivel más alto del ecosistema MyOMM, sujeto a evaluación y aprobación por parte de nuestros agentes.",
  },
  {
    name: "Plata",
    price: "$2.850.000",
    color: {
      background: "#f3f4f6",
      border: "#d1d5db",
      text: "#374151",
    },
    description:
      "Una membresía premium con acceso a una selección curada de propiedades, bajo validación de nuestro comité.",
  },
  {
    name: "Bronce",
    price: "$600.000",
    color: {
      background: "#fce7f3",
      border: "#f9a8d4",
      text: "#9d174d",
    },
    description:
      "Nivel de entrada al universo MyOMM, sujeto a entrevista, perfilamiento y aprobación de nuestro equipo.",
  },
];

export default function MembershipsPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f7fb",
        fontFamily: "Arial, sans-serif",
        color: "#111827",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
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
          }}
        >
          <div
            style={{
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#cbd5e1",
              marginBottom: "12px",
            }}
          >
            MyOMM Memberships
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "48px",
              lineHeight: 1.05,
              maxWidth: "800px",
            }}
          >
            Membresías sujetas a filtro, validación y derecho de admisión
          </h1>

          <p
            style={{
              margin: "16px 0 0",
              color: "#cbd5e1",
              fontSize: "18px",
              lineHeight: 1.5,
              maxWidth: "850px",
            }}
          >
            MyOMM se reserva el derecho de entrada al ecosistema. Toda solicitud
            será evaluada por nuestros agentes, quienes validarán el perfil del
            aspirante y su afinidad con la experiencia del club.
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "24px",
            }}
          >
            <Link
              href="/"
              style={{
                textDecoration: "none",
                background: "white",
                color: "#111827",
                padding: "14px 18px",
                borderRadius: "14px",
                fontWeight: 700,
              }}
            >
              Volver al catálogo
            </Link>
          </div>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
            marginBottom: "30px",
          }}
        >
          {plans.map((plan) => (
            <article
              key={plan.name}
              style={{
                background: "white",
                borderRadius: "24px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  background: plan.color.background,
                  borderBottom: `1px solid ${plan.color.border}`,
                  padding: "22px",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    padding: "8px 12px",
                    borderRadius: "999px",
                    border: `1px solid ${plan.color.border}`,
                    color: plan.color.text,
                    fontWeight: 700,
                    fontSize: "13px",
                    marginBottom: "16px",
                  }}
                >
                  Nivel {plan.name}
                </div>

                <h2
                  style={{
                    margin: 0,
                    fontSize: "34px",
                    lineHeight: 1.1,
                  }}
                >
                  {plan.name}
                </h2>

                <div
                  style={{
                    marginTop: "10px",
                    fontSize: "40px",
                    fontWeight: 800,
                    color: "#111827",
                  }}
                >
                  {plan.price}
                </div>

                <div
                  style={{
                    marginTop: "4px",
                    color: "#6b7280",
                    fontSize: "14px",
                  }}
                >
                  mensual
                </div>
              </div>

              <div style={{ padding: "22px" }}>
                <p
                  style={{
                    marginTop: 0,
                    color: "#4b5563",
                    lineHeight: 1.6,
                    minHeight: "96px",
                  }}
                >
                  {plan.description}
                </p>

                <div
                  style={{
                    background: "#f9fafb",
                    border: "1px solid #eef2f7",
                    borderRadius: "16px",
                    padding: "16px",
                    marginBottom: "18px",
                  }}
                >
                  <strong style={{ display: "block", marginBottom: "8px" }}>
                    Condición de ingreso
                  </strong>
                  <span style={{ color: "#6b7280", lineHeight: 1.5 }}>
                    La aceptación no es automática. El ingreso está sujeto a
                    entrevista, revisión de perfil y validación por parte de
                    nuestro equipo.
                  </span>
                </div>

                <Link
                  href={`/membresias/solicitud?plan=${encodeURIComponent(plan.name)}`}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "center",
                    textDecoration: "none",
                    background: "#111827",
                    color: "white",
                    borderRadius: "14px",
                    padding: "14px 18px",
                    fontWeight: 700,
                    fontSize: "15px",
                  }}
                >
                  Solicitar evaluación
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section
          style={{
            background: "white",
            borderRadius: "24px",
            border: "1px solid #e5e7eb",
            padding: "28px",
          }}
        >
          <h2 style={{ marginTop: 0 }}>Política de admisión MyOMM</h2>
          <div
            style={{
              display: "grid",
              gap: "14px",
              color: "#4b5563",
              lineHeight: 1.6,
            }}
          >
            <p style={{ margin: 0 }}>
              MyOMM se reserva el derecho de admisión tanto para miembros como
              para propiedades que aspiren a pertenecer al ecosistema.
            </p>
            <p style={{ margin: 0 }}>
              La clasificación de una propiedad dentro de los niveles Oro,
              Plata o Bronce será definida exclusivamente por el comité curador
              de casas de MyOMM.
            </p>
            <p style={{ margin: 0 }}>
              La solicitud de un miembro tampoco implica aceptación automática.
              Cada caso será evaluado por nuestros agentes según perfil,
              disponibilidad y lineamientos del club.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}