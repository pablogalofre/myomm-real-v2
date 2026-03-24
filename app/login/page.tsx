"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    const { data: userProfile, error: profileError } = await supabase
      .from("users")
      .select("is_admin, is_owner, is_member")
      .eq("email", email)
      .single();

    if (profileError || !userProfile) {
      setMessage("No se encontró el perfil del usuario en la base de datos.");
      setLoading(false);
      return;
    }

    if (userProfile.is_admin) {
      window.location.href = "/dashboard/propietario";
      return;
    }

    if (userProfile.is_owner) {
      window.location.href = "/dashboard/propietario";
      return;
    }

    if (userProfile.is_member) {
      window.location.href = "/perfil";
      return;
    }

    setMessage("Tu usuario no tiene un rol asignado.");
    setLoading(false);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "#0b1020",
        color: "white",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: "100%",
          maxWidth: "420px",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: "16px",
          padding: "24px",
          background: "rgba(255,255,255,0.04)",
        }}
      >
        <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Ingresar</h1>

        <label style={{ display: "grid", gap: "8px", marginBottom: "16px" }}>
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            required
            style={{
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid #444",
              background: "#111827",
              color: "white",
            }}
          />
        </label>

        <label style={{ display: "grid", gap: "8px", marginBottom: "16px" }}>
          <span>Contraseña</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
            style={{
              padding: "14px",
              borderRadius: "12px",
              border: "1px solid #444",
              background: "#111827",
              color: "white",
            }}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "#ffffff",
            color: "#111827",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {loading ? "Ingresando..." : "Entrar"}
        </button>

        {message && (
          <p style={{ marginTop: "16px", color: "#fca5a5" }}>{message}</p>
        )}
      </form>
    </div>
  );
}