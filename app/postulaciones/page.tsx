"use client";

import { useState } from "react";

export default function PostulacionesPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      <section
        style={{
          marginBottom: "30px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            fontWeight: 800,
            marginBottom: "12px",
          }}
        >
          Postula tu propiedad a MyOMM
        </h1>

        <p
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            color: "#6b7280",
            fontSize: "18px",
          }}
        >
          Si tienes una propiedad que encaja con el estándar MyOMM, déjanos tus
          datos y te contactaremos para revisar su potencial dentro del
          ecosistema.
        </p>
      </section>

      <section
        style={{
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: "18px",
          padding: "24px",
        }}
      >
        {sent ? (
          <div
            style={{
              padding: "20px",
              borderRadius: "14px",
              background: "#ecfdf5",
              border: "1px solid #a7f3d0",
              color: "#065f46",
              fontWeight: 600,
            }}
          >
            Gracias. Recibimos tu postulación y te contactaremos pronto.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "grid",
              gap: "16px",
            }}
          >
            <div style={grid2}>
              <Field label="Nombre completo" placeholder="Tu nombre" />
              <Field label="Email" placeholder="tu@email.com" type="email" />
            </div>

            <div style={grid2}>
              <Field label="Teléfono" placeholder="Tu teléfono" />
              <Field label="Ciudad" placeholder="Ciudad de la propiedad" />
            </div>

            <div style={grid2}>
              <Field label="Nombre de la propiedad" placeholder="Ej. Casa Mar" />
              <Field label="Ubicación" placeholder="Ej. Cartagena, Colombia" />
            </div>

            <div style={grid2}>
              <Field label="Número de habitaciones" placeholder="Ej. 5" />
              <Field label="Capacidad de huéspedes" placeholder="Ej. 12" />
            </div>

            <label style={labelStyle}>
              <span>Cuéntanos sobre la propiedad</span>
              <textarea
                placeholder="Describe la casa, amenidades, vista, servicios, ubicación y cualquier detalle importante."
                required
                style={textareaStyle}
              />
            </label>

            <label style={labelStyle}>
              <span>¿Por qué crees que encaja en MyOMM?</span>
              <textarea
                placeholder="Cuéntanos por qué esta propiedad debería entrar al ecosistema."
                required
                style={textareaStyle}
              />
            </label>

            <button type="submit" style={buttonPrimary}>
              Enviar postulación
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label style={labelStyle}>
      <span>{label}</span>
      <input type={type} placeholder={placeholder} required style={inputStyle} />
    </label>
  );
}

const grid2: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "16px",
};

const labelStyle: React.CSSProperties = {
  display: "grid",
  gap: "8px",
  fontWeight: 600,
  color: "#111827",
};

const inputStyle: React.CSSProperties = {
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
  outline: "none",
};

const textareaStyle: React.CSSProperties = {
  minHeight: "130px",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
  outline: "none",
  resize: "vertical",
};

const buttonPrimary: React.CSSProperties = {
  background: "#111827",
  color: "white",
  padding: "14px 16px",
  borderRadius: "12px",
  fontWeight: 700,
  border: "none",
  cursor: "pointer",
};