"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        maxWidth: "1180px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      {/* HERO */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            fontWeight: 800,
            marginBottom: "16px",
          }}
        >
          Un ecosistema curado de propiedades y membresías premium
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#6b7280",
            maxWidth: "600px",
            margin: "0 auto 30px",
          }}
        >
          Accede a múltiples casas de lujo con una sola membresía o monetiza tu
          propiedad dentro del ecosistema MyOMM.
        </p>

        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href="/membresias" style={buttonPrimary}>
            Ver membresías
          </Link>

          <Link href="/postulaciones" style={buttonSecondary}>
            Postular mi propiedad
          </Link>
        </div>
      </section>

      {/* BLOQUES PRINCIPALES */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
          marginBottom: "60px",
        }}
      >
        <div style={card}>
          <h3 style={cardTitle}>Para miembros</h3>
          <p style={cardText}>
            Accede a una red de propiedades premium, reserva tus fechas y vive
            experiencias únicas sin complicaciones.
          </p>

          <Link href="/membresias" style={buttonPrimary}>
            Explorar membresías
          </Link>
        </div>

        <div style={card}>
          <h3 style={cardTitle}>Para propietarios</h3>
          <p style={cardText}>
            Monetiza tu propiedad dentro del ecosistema MyOMM y accede a otras
            casas del mismo nivel.
          </p>

          <Link href="/postulaciones" style={buttonPrimary}>
            Postular propiedad
          </Link>
        </div>

        <div style={card}>
          <h3 style={cardTitle}>Explorar propiedades</h3>
          <p style={cardText}>
            Descubre las propiedades disponibles dentro del ecosistema curado de
            MyOMM.
          </p>

          <Link href="/properties" style={buttonPrimary}>
            Ver propiedades
          </Link>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section
        style={{
          marginBottom: "60px",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            fontWeight: 700,
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          Cómo funciona
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          <div style={card}>
            <h4 style={stepTitle}>1. Te haces miembro</h4>
            <p style={cardText}>
              Pagas una membresía mensual y accedes a todo el ecosistema.
            </p>
          </div>

          <div style={card}>
            <h4 style={stepTitle}>2. Reservas tus fechas</h4>
            <p style={cardText}>
              Eliges tus estadías según disponibilidad (hasta 44 noches al año).
            </p>
          </div>

          <div style={card}>
            <h4 style={stepTitle}>3. Disfrutas</h4>
            <p style={cardText}>
              Vive experiencias únicas en diferentes propiedades premium.
            </p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section
        style={{
          textAlign: "center",
          padding: "40px",
          background: "#111827",
          color: "white",
          borderRadius: "16px",
        }}
      >
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>
          Empieza hoy con MyOMM
        </h2>

        <p style={{ marginBottom: "20px", color: "#d1d5db" }}>
          Únete como miembro o postula tu propiedad para hacer parte del
          ecosistema.
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href="/membresias" style={buttonWhite}>
            Ver membresías
          </Link>

          <Link href="/postulaciones" style={buttonOutlineWhite}>
            Postular propiedad
          </Link>
        </div>
      </section>
    </main>
  );
}

/* ====== ESTILOS ====== */

const card: React.CSSProperties = {
  background: "white",
  padding: "20px",
  borderRadius: "16px",
  border: "1px solid #e5e7eb",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const cardTitle: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: 700,
};

const stepTitle: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: 700,
};

const cardText: React.CSSProperties = {
  color: "#6b7280",
};

const buttonPrimary: React.CSSProperties = {
  background: "#111827",
  color: "white",
  padding: "10px 14px",
  borderRadius: "10px",
  fontWeight: 700,
  textDecoration: "none",
  textAlign: "center",
};

const buttonSecondary: React.CSSProperties = {
  background: "white",
  color: "#111827",
  padding: "10px 14px",
  borderRadius: "10px",
  fontWeight: 700,
  textDecoration: "none",
  border: "1px solid #d1d5db",
};

const buttonWhite: React.CSSProperties = {
  background: "white",
  color: "#111827",
  padding: "10px 14px",
  borderRadius: "10px",
  fontWeight: 700,
  textDecoration: "none",
};

const buttonOutlineWhite: React.CSSProperties = {
  background: "transparent",
  color: "white",
  padding: "10px 14px",
  borderRadius: "10px",
  fontWeight: 700,
  textDecoration: "none",
  border: "1px solid white",
};