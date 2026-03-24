"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function CreatePropertyPage() {
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("Colombia");
  const [address, setAddress] = useState("");
  const [propertyType, setPropertyType] = useState("Casa");

  const [monthlyFee, setMonthlyFee] = useState("");
  const [adminCost, setAdminCost] = useState("");
  const [staffCost, setStaffCost] = useState("");
  const [servicesCost, setServicesCost] = useState("");
  const [suppliesCost, setSuppliesCost] = useState("");
  const [reserveFundPercent, setReserveFundPercent] = useState("10");

  const [files, setFiles] = useState<File[]>([]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!files.length) {
      alert("Debes subir al menos una foto de la propiedad.");
      return;
    }

    setSaving(true);

    const { data: propertyData, error: propertyError } = await supabase
      .from("properties")
      .insert([
        {
          owner_name: ownerName,
          owner_email: ownerEmail,
          owner_phone: ownerPhone,
          name,
          city,
          country,
          address,
          property_type: propertyType,
          status: "pending_review",
          tier: null,
          monthly_fee: Number(monthlyFee || 0),
          admin_cost: Number(adminCost || 0),
          staff_cost: Number(staffCost || 0),
          services_cost: Number(servicesCost || 0),
          supplies_cost: Number(suppliesCost || 0),
          reserve_fund_percent: Number(reserveFundPercent || 0),
        },
      ])
      .select("id")
      .single();

    if (propertyError || !propertyData) {
      setSaving(false);
      alert(`No se pudo crear la propiedad: ${propertyError?.message}`);
      return;
    }

    const propertyId = propertyData.id;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileExt = file.name.split(".").pop();
      const fileName = `${propertyId}/${Date.now()}-${i}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(fileName, file, {
          upsert: true,
        });

      if (uploadError) {
        setSaving(false);
        alert(`Error subiendo ${file.name}: ${uploadError.message}`);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from("property-images")
        .getPublicUrl(fileName);

      const imageUrl = publicUrlData.publicUrl;

      const { error: imageInsertError } = await supabase
        .from("property_images")
        .insert([
          {
            property_id: propertyId,
            image_url: imageUrl,
            sort_order: i,
          },
        ]);

      if (imageInsertError) {
        setSaving(false);
        alert(`Error guardando imagen ${file.name}: ${imageInsertError.message}`);
        return;
      }
    }

    setSaving(false);
    setCreatedId(propertyId);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main style={pageStyle}>
        <div style={{ maxWidth: "920px", margin: "0 auto" }}>
          <section style={heroSuccessStyle}>
            <div style={eyebrowStyle}>Postulación recibida</div>
            <h1 style={heroTitleStyle}>Tu propiedad fue recibida por MyOMM</h1>
            <p style={heroTextStyle}>
              Estimado propietario, tu casa quedó sujeta a revisión de nuestro
              comité curador. MyOMM definirá internamente si la propiedad aplica
              al ecosistema y a qué nivel podría pertenecer: Oro, Plata o Bronce.
              Uno de nuestros agentes se pondrá en contacto contigo.
            </p>
          </section>

          <section style={cardStyle}>
            <h2 style={{ marginTop: 0 }}>Siguiente paso</h2>
            <p style={{ color: "#4b5563", lineHeight: 1.6 }}>
              Ya recibimos la postulación completa con las fotos de la casa.
              Ahora el equipo interno de MyOMM revisará tu propiedad.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {createdId && (
                <Link href={`/properties/${createdId}`} style={primaryLink}>
                  Ver propiedad postulada
                </Link>
              )}
              <Link href="/" style={secondaryLink}>
                Volver al inicio
              </Link>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main style={pageStyle}>
      <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "32px 24px 60px" }}>
        <section style={heroStyle}>
          <div>
            <div style={eyebrowStyle}>Propietarios MyOMM</div>
            <h1 style={heroTitleStyle}>
              Postula tu propiedad con toda la información y fotos en un solo envío
            </h1>
            <p style={heroTextStyle}>
              La postulación no implica publicación automática. MyOMM se reserva
              el derecho de admisión de propiedades y la clasificación interna
              en Oro, Plata o Bronce.
            </p>
          </div>

          <div style={sideDarkCard}>
            <InfoPill
              title="Curaduría"
              text="La junta de MyOMM decide si la casa entra al ecosistema."
            />
            <InfoPill
              title="Clasificación"
              text="El propietario no define Oro, Plata o Bronce."
            />
            <InfoPill
              title="Publicación"
              text="La casa solo aparece al público cuando MyOMM la aprueba."
            />
          </div>
        </section>

        <form onSubmit={handleSubmit} style={{ ...cardStyle, marginTop: "24px" }}>
          <h2 style={{ marginTop: 0 }}>Datos del propietario</h2>

          <div style={grid2}>
            <Field label="Nombre del propietario" value={ownerName} onChange={setOwnerName} placeholder="Nombre completo" />
            <Field label="Email del propietario" value={ownerEmail} onChange={setOwnerEmail} placeholder="correo@ejemplo.com" type="email" />
          </div>

          <div style={grid2}>
            <Field label="Teléfono del propietario" value={ownerPhone} onChange={setOwnerPhone} placeholder="Número de contacto" />
            <div />
          </div>

          <h2 style={{ marginBottom: "8px" }}>Datos de la propiedad</h2>

          <div style={grid2}>
            <Field label="Nombre de la propiedad" value={name} onChange={setName} placeholder="Ej: Casa Mar" />
            <Field label="Ciudad" value={city} onChange={setCity} placeholder="Ej: Cartagena" />
          </div>

          <div style={grid2}>
            <Field label="País" value={country} onChange={setCountry} placeholder="Ej: Colombia" />
            <Field label="Tipo de propiedad" value={propertyType} onChange={setPropertyType} placeholder="Ej: Casa" />
          </div>

          <Field label="Dirección" value={address} onChange={setAddress} placeholder="Ej: Barú, Cartagena" />

          <div style={uploadBox}>
            <strong style={{ display: "block", marginBottom: "8px" }}>
              Fotos de la propiedad
            </strong>
            <p style={{ marginTop: 0, color: "#4b5563", lineHeight: 1.6 }}>
              Sube aquí las fotos de la casa. La postulación debe llegar completa
              a MyOMM, incluyendo imágenes.
            </p>

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              style={{
                marginTop: "8px",
                padding: "12px",
                border: "1px solid #d1d5db",
                borderRadius: "12px",
                width: "100%",
                background: "white",
              }}
            />

            {files.length > 0 && (
              <div style={{ marginTop: "14px", color: "#374151" }}>
                {files.length} archivo(s) seleccionado(s)
              </div>
            )}
          </div>

          <h2 style={{ marginBottom: "8px" }}>Vista financiera interna</h2>
          <p style={{ color: "#6b7280", marginTop: 0 }}>
            Esta información es solo para evaluación interna de MyOMM.
          </p>

          <div style={grid3}>
            <Field label="Ingreso estimado mensual" value={monthlyFee} onChange={setMonthlyFee} placeholder="Ej: 4000000" type="number" />
            <Field label="Administración" value={adminCost} onChange={setAdminCost} placeholder="Ej: 1800000" type="number" />
            <Field label="Staff" value={staffCost} onChange={setStaffCost} placeholder="Ej: 2200000" type="number" />
            <Field label="Servicios" value={servicesCost} onChange={setServicesCost} placeholder="Ej: 1200000" type="number" />
            <Field label="Insumos" value={suppliesCost} onChange={setSuppliesCost} placeholder="Ej: 900000" type="number" />
            <Field label="% Fondo de reserva" value={reserveFundPercent} onChange={setReserveFundPercent} placeholder="Ej: 10" type="number" />
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
            <button type="submit" disabled={saving} style={submitButton}>
              {saving ? "Enviando postulación..." : "Enviar postulación completa"}
            </button>

            <Link href="/" style={secondaryLink}>
              Cancelar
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
          padding: "14px",
          border: "1px solid #d1d5db",
          borderRadius: "12px",
          fontSize: "15px",
          background: "white",
          outline: "none",
        }}
      />
    </label>
  );
}

function InfoPill({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "16px",
        padding: "14px",
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: "6px" }}>{title}</div>
      <div style={{ color: "#cbd5e1", lineHeight: 1.5, fontSize: "14px" }}>
        {text}
      </div>
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: "#f7f7fb",
  fontFamily: "Arial, sans-serif",
  color: "#111827",
  padding: "32px 24px 60px",
};

const heroStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
  color: "white",
  borderRadius: "28px",
  padding: "42px",
  display: "grid",
  gridTemplateColumns: "1.4fr 1fr",
  gap: "24px",
  alignItems: "center",
};

const heroSuccessStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
  color: "white",
  borderRadius: "28px",
  padding: "42px",
  marginBottom: "24px",
};

const eyebrowStyle: React.CSSProperties = {
  fontSize: "13px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#cbd5e1",
  marginBottom: "12px",
};

const heroTitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "46px",
  lineHeight: 1.05,
  maxWidth: "760px",
};

const heroTextStyle: React.CSSProperties = {
  margin: "16px 0 0",
  color: "#cbd5e1",
  fontSize: "18px",
  lineHeight: 1.6,
  maxWidth: "760px",
};

const sideDarkCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "22px",
  padding: "22px",
  display: "grid",
  gap: "14px",
};

const cardStyle: React.CSSProperties = {
  background: "white",
  border: "1px solid #e5e7eb",
  borderRadius: "24px",
  padding: "28px",
  display: "grid",
  gap: "22px",
};

const uploadBox: React.CSSProperties = {
  background: "#f9fafb",
  border: "1px solid #eef2f7",
  borderRadius: "18px",
  padding: "18px",
};

const grid2: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
};

const grid3: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "16px",
};

const submitButton: React.CSSProperties = {
  background: "#111827",
  color: "white",
  border: "none",
  borderRadius: "14px",
  padding: "14px 18px",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: "15px",
};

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