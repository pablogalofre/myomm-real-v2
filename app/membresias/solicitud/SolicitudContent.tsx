"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function SolicitudContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") || "MyOMM";

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [direccion, setDireccion] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [grupoFamiliar, setGrupoFamiliar] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [acepta, setAcepta] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!acepta) {
      alert("Debes aceptar términos y condiciones.");
      return;
    }

    setSaving(true);

    const { error } = await supabase.from("membership_requests").insert([
      {
        plan,
        first_name: nombre,
        last_name: apellido,
        address: direccion,
        city: ciudad,
        email,
        phone: telefono,
        family_group_size: Number(grupoFamiliar || 0),
        birth_date: fechaNacimiento,
        company_name: empresa,
        accepted_terms: acepta,
        status: "new",
      },
    ]);

    setSaving(false);

    if (error) {
      alert(`No se pudo guardar la solicitud: ${error.message}`);
      return;
    }

    alert(
      `Gracias ${nombre}. Tu solicitud para la membresía ${plan} fue recibida. Nuestro equipo revisará tu perfil y uno de nuestros agentes se pondrá en contacto contigo.`
    );

    setNombre("");
    setApellido("");
    setDireccion("");
    setCiudad("");
    setEmail("");
    setTelefono("");
    setGrupoFamiliar("");
    setFechaNacimiento("");
    setEmpresa("");
    setAcepta(false);
  }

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
          maxWidth: "900px",
          margin: "0 auto",
          padding: "32px 24px 60px",
        }}
      >
        <section
          style={{
            background: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
            color: "white",
            borderRadius: "28px",
            padding: "36px",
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
            Solicitud de ingreso
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "42px",
              lineHeight: 1.08,
            }}
          >
            Aplicación a membresía {plan}
          </h1>

          <p
            style={{
              margin: "16px 0 0",
              color: "#cbd5e1",
              fontSize: "17px",
              lineHeight: 1.5,
              maxWidth: "720px",
            }}
          >
            Completa este formulario. La aceptación está sujeta a revisión por
            parte de nuestros agentes y al derecho de admisión de MyOMM.
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          style={{
            background: "white",
            borderRadius: "24px",
            border: "1px solid #e5e7eb",
            padding: "28px",
            display: "grid",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field
              label="Nombre"
              value={nombre}
              onChange={setNombre}
              placeholder="Tu nombre"
            />
            <Field
              label="Apellido"
              value={apellido}
              onChange={setApellido}
              placeholder="Tu apellido"
            />
          </div>

          <Field
            label="Dirección"
            value={direccion}
            onChange={setDireccion}
            placeholder="Dirección de residencia"
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field
              label="Ciudad"
              value={ciudad}
              onChange={setCiudad}
              placeholder="Ciudad"
            />
            <Field
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field
              label="Teléfono"
              value={telefono}
              onChange={setTelefono}
              placeholder="Número de contacto"
            />
            <Field
              label="Número de personas en tu grupo familiar"
              type="number"
              value={grupoFamiliar}
              onChange={setGrupoFamiliar}
              placeholder="Ej: 4"
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field
              label="Fecha de nacimiento"
              type="date"
              value={fechaNacimiento}
              onChange={setFechaNacimiento}
              placeholder=""
            />
            <Field
              label="Nombre de empresa"
              value={empresa}
              onChange={setEmpresa}
              placeholder="Empresa"
            />
          </div>

          <label
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "start",
              marginTop: "4px",
              color: "#374151",
            }}
          >
            <input
              type="checkbox"
              checked={acepta}
              onChange={(e) => setAcepta(e.target.checked)}
              style={{ marginTop: "3px" }}
            />
            <span>Acepto términos y condiciones.</span>
          </label>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "8px",
            }}
          >
            <button
              type="submit"
              disabled={saving}
              style={{
                background: "#111827",
                color: "white",
                border: "none",
                borderRadius: "14px",
                padding: "14px 18px",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "15px",
                opacity: saving ? 0.7 : 1,
              }}
            >
              {saving ? "Enviando..." : "Enviar solicitud"}
            </button>

            <Link
              href="/membresias"
              style={{
                textDecoration: "none",
                background: "white",
                color: "#111827",
                border: "1px solid #d1d5db",
                borderRadius: "14px",
                padding: "14px 18px",
                fontWeight: 700,
                fontSize: "15px",
              }}
            >
              Volver
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <label style={{ display: "grid", gap: "8px" }}>
      <span style={{ fontWeight: 700, color: "#374151" }}>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        style={{
          padding: "14px 14px",
          border: "1px solid #d1d5db",
          borderRadius: "12px",
          fontSize: "15px",
          outline: "none",
          background: "white",
        }}
      />
    </label>
  );
}