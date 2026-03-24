"use client";
export const dynamic = 'force-dynamic'
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function InternalLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/postulaciones";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/internal-login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    setLoading(false);

    if (!res.ok) {
      alert("Usuario o contraseña incorrectos");
      return;
    }

    router.push(next);
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f7fb",
        fontFamily: "Arial, sans-serif",
        color: "#111827",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "white",
          border: "1px solid #e5e7eb",
          borderRadius: "24px",
          padding: "28px",
          boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
        }}
      >
        <div
          style={{
            fontSize: "13px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#6b7280",
            marginBottom: "10px",
          }}
        >
          Acceso interno MyOMM
        </div>

        <h1 style={{ marginTop: 0, marginBottom: "10px" }}>Zona privada</h1>
        <p style={{ color: "#6b7280", lineHeight: 1.6, marginTop: 0 }}>
          Ingresa con tu usuario y contraseña para acceder al panel interno de
          revisión.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gap: "16px",
            marginTop: "18px",
          }}
        >
          <label style={{ display: "grid", gap: "8px" }}>
            <span style={{ fontWeight: 700 }}>Usuario</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Usuario"
              required
              style={inputStyle}
            />
          </label>

          <label style={{ display: "grid", gap: "8px" }}>
            <span style={{ fontWeight: 700 }}>Contraseña</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              required
              style={inputStyle}
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#111827",
              color: "white",
              border: "none",
              borderRadius: "14px",
              padding: "14px 18px",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: "15px",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "14px",
  border: "1px solid #d1d5db",
  borderRadius: "12px",
  fontSize: "15px",
  background: "white",
  outline: "none",
};