"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type PropertyImage = {
  id: string;
  image_url: string;
  sort_order: number | null;
};

export default function EditPropertyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("Colombia");
  const [address, setAddress] = useState("");
  const [tier, setTier] = useState("");
  const [propertyType, setPropertyType] = useState("Casa");
  const [status, setStatus] = useState("active");

  const [monthlyFee, setMonthlyFee] = useState("");
  const [adminCost, setAdminCost] = useState("");
  const [staffCost, setStaffCost] = useState("");
  const [servicesCost, setServicesCost] = useState("");
  const [suppliesCost, setSuppliesCost] = useState("");
  const [reserveFundPercent, setReserveFundPercent] = useState("");

  const [images, setImages] = useState<PropertyImage[]>([]);

  async function loadProperty() {
    try {
      const { data: property, error: propertyError } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .single();

      if (propertyError || !property) {
        alert("Error cargando propiedad");
        setLoading(false);
        return;
      }

      const { data: imageRows, error: imageError } = await supabase
        .from("property_images")
        .select("*")
        .eq("property_id", id)
        .order("sort_order", { ascending: true });

      if (imageError) {
        console.log("Error cargando imágenes:", imageError.message);
      }

      setName(property.name ?? "");
      setCity(property.city ?? "");
      setCountry(property.country ?? "Colombia");
      setAddress(property.address ?? "");
      setTier(property.tier ?? "");
      setPropertyType(property.property_type ?? "Casa");
      setStatus(property.status ?? "active");

      setMonthlyFee(String(property.monthly_fee ?? ""));
      setAdminCost(String(property.admin_cost ?? ""));
      setStaffCost(String(property.staff_cost ?? ""));
      setServicesCost(String(property.services_cost ?? ""));
      setSuppliesCost(String(property.supplies_cost ?? ""));
      setReserveFundPercent(String(property.reserve_fund_percent ?? ""));

      setImages((imageRows ?? []) as PropertyImage[]);
    } catch (err) {
      console.log(err);
      alert("Error cargando propiedad");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProperty();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const { error } = await supabase
      .from("properties")
      .update({
        name,
        city,
        country,
        address,
        tier,
        property_type: propertyType,
        status,
        monthly_fee: Number(monthlyFee || 0),
        admin_cost: Number(adminCost || 0),
        staff_cost: Number(staffCost || 0),
        services_cost: Number(servicesCost || 0),
        supplies_cost: Number(suppliesCost || 0),
        reserve_fund_percent: Number(reserveFundPercent || 0),
      })
      .eq("id", id);

    setSaving(false);

    if (error) {
      alert("Error guardando cambios");
      return;
    }

    alert("Propiedad actualizada");
    router.push(`/properties/${id}`);
  }

  async function handleUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    setUploading(true);

    for (let index = 0; index < files.length; index++) {
      const file = files[index];
      const safeName = file.name.replace(/\s+/g, "-");
      const filePath = `${id}/${crypto.randomUUID()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(filePath, file);

      if (uploadError) {
        alert(`Error subiendo ${file.name}`);
        setUploading(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from("property-images")
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase.from("property_images").insert([
        {
          property_id: id,
          image_url: publicUrlData.publicUrl,
          sort_order: images.length + index,
        },
      ]);

      if (insertError) {
        alert(`Error guardando referencia de ${file.name}`);
        setUploading(false);
        return;
      }
    }

    await loadProperty();
    setUploading(false);

    if (e.target) {
      e.target.value = "";
    }
  }

  async function handleDeleteImage(imageId: string) {
    const ok = window.confirm("¿Seguro que quieres borrar esta foto?");
    if (!ok) return;

    const { error } = await supabase
      .from("property_images")
      .delete()
      .eq("id", imageId);

    if (error) {
      alert("No se pudo borrar la foto");
      return;
    }

    setImages((prev) => prev.filter((img) => img.id !== imageId));
  }

  if (loading) {
    return <main style={{ padding: "40px", fontFamily: "Arial" }}>Cargando...</main>;
  }

  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial",
        background: "#f7f7f7",
        minHeight: "100vh",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto", display: "grid", gap: "24px" }}>
        <div>
          <h1 style={{ marginBottom: "8px" }}>Editar propiedad</h1>
          <p style={{ color: "#6b7280", margin: 0 }}>
            Ajusta datos, costos y fotos de la propiedad.
          </p>
        </div>

        <div
          style={{
            background: "white",
            padding: "24px",
            borderRadius: "18px",
            border: "1px solid #e5e7eb",
            display: "grid",
            gap: "18px",
          }}
        >
          <div>
            <h2 style={{ marginTop: 0 }}>Fotos</h2>
            <p style={{ color: "#6b7280", marginTop: "6px" }}>
              Sube una o varias imágenes desde tu computador.
            </p>
          </div>

          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            style={inputStyle}
          />

          {uploading && <div>Subiendo imágenes...</div>}

          {images.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "16px",
              }}
            >
              {images.map((image) => (
                <div
                  key={image.id}
                  style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: "16px",
                    overflow: "hidden",
                    background: "white",
                  }}
                >
                  <img
                    src={image.image_url}
                    alt="Foto propiedad"
                    style={{
                      width: "100%",
                      height: "160px",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div style={{ padding: "12px" }}>
                    <button
                      type="button"
                      onClick={() => handleDeleteImage(image.id)}
                      style={dangerButton}
                    >
                      Borrar foto
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gap: "24px",
            background: "white",
            padding: "24px",
            borderRadius: "18px",
            border: "1px solid #e5e7eb",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" style={inputStyle} />
            <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ciudad" style={inputStyle} />
            <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="País" style={inputStyle} />
            <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Dirección" style={inputStyle} />
            <input value={tier} onChange={(e) => setTier(e.target.value)} placeholder="Tier" style={inputStyle} />
            <input value={propertyType} onChange={(e) => setPropertyType(e.target.value)} placeholder="Tipo" style={inputStyle} />
            <input value={status} onChange={(e) => setStatus(e.target.value)} placeholder="Status" style={inputStyle} />
          </div>

          <h2 style={{ margin: 0 }}>Modelo financiero</h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <input value={monthlyFee} onChange={(e) => setMonthlyFee(e.target.value)} placeholder="Fee mensual" style={inputStyle} />
            <input value={adminCost} onChange={(e) => setAdminCost(e.target.value)} placeholder="Administración" style={inputStyle} />
            <input value={staffCost} onChange={(e) => setStaffCost(e.target.value)} placeholder="Staff" style={inputStyle} />
            <input value={servicesCost} onChange={(e) => setServicesCost(e.target.value)} placeholder="Servicios" style={inputStyle} />
            <input value={suppliesCost} onChange={(e) => setSuppliesCost(e.target.value)} placeholder="Insumos" style={inputStyle} />
            <input value={reserveFundPercent} onChange={(e) => setReserveFundPercent(e.target.value)} placeholder="% Fondo reserva" style={inputStyle} />
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button type="submit" disabled={saving} style={primaryButton}>
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>

            <button
              type="button"
              onClick={() => router.push(`/properties/${id}`)}
              style={secondaryButton}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "12px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  fontSize: "14px",
  background: "white",
};

const primaryButton: React.CSSProperties = {
  padding: "12px 16px",
  border: "none",
  borderRadius: "10px",
  background: "#111827",
  color: "white",
  fontWeight: 600,
  cursor: "pointer",
};

const secondaryButton: React.CSSProperties = {
  padding: "12px 16px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  background: "white",
  color: "#111827",
  fontWeight: 600,
  cursor: "pointer",
};

const dangerButton: React.CSSProperties = {
  padding: "10px 12px",
  border: "none",
  borderRadius: "10px",
  background: "#991b1b",
  color: "white",
  fontWeight: 600,
  cursor: "pointer",
  width: "100%",
};