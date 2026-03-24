"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type AppUser = {
  id: string;
  name: string;
  email: string;
  is_member: boolean;
  is_owner: boolean;
  is_admin: boolean;
};

export default function Header() {
  const [loading, setLoading] = useState(true);
  const [appUser, setAppUser] = useState<AppUser | null>(null);

  useEffect(() => {
    async function loadUser() {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user?.email) {
        setAppUser(null);
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("users")
        .select("id, name, email, is_member, is_owner, is_admin")
        .eq("email", user.email)
        .single();

      setAppUser(data ?? null);
      setLoading(false);
    }

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadUser();
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  function getPanelLink() {
    if (!appUser) return "/login";
    if (appUser.is_admin) return "/dashboard/propietario";
    if (appUser.is_owner) return "/dashboard/propietario";
    if (appUser.is_member) return "/perfil";
    return "/perfil";
  }

  function getPanelLabel() {
    if (!appUser) return "Ingresar";
    if (appUser.is_admin) return "Mi panel";
    if (appUser.is_owner) return "Mi panel";
    if (appUser.is_member) return "Mi cuenta";
    return "Mi cuenta";
  }

  return (
    <header
      style={{
        borderBottom: "1px solid #e5e7eb",
        background: "white",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/"
          style={{
            textDecoration: "none",
            color: "#111827",
            fontWeight: 800,
            fontSize: "22px",
          }}
        >
          MyOMM
        </Link>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            flexWrap: "wrap",
          }}
        >
          <Link href="/" style={linkStyle}>
            Inicio
          </Link>

          <Link href="/propiedades" style={linkStyle}>
            Propiedades
          </Link>

          <Link href="/membresias" style={linkStyle}>
            Membresías
          </Link>

          <Link href="/postulaciones" style={linkStyle}>
            Postular propiedad
          </Link>

          {!loading && !appUser && (
            <Link href="/login" style={buttonPrimary}>
              Ingresar
            </Link>
          )}

          {!loading && appUser && (
            <>
              <Link href={getPanelLink()} style={buttonPrimary}>
                {getPanelLabel()}
              </Link>

              <button onClick={handleLogout} style={buttonSecondary}>
                Cerrar sesión
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

const linkStyle: React.CSSProperties = {
  textDecoration: "none",
  color: "#374151",
  fontWeight: 500,
};

const buttonPrimary: React.CSSProperties = {
  textDecoration: "none",
  background: "#111827",
  color: "white",
  padding: "10px 14px",
  borderRadius: "10px",
  fontWeight: 700,
  border: "none",
  display: "inline-block",
};

const buttonSecondary: React.CSSProperties = {
  background: "white",
  color: "#111827",
  padding: "10px 14px",
  borderRadius: "10px",
  fontWeight: 700,
  border: "1px solid #d1d5db",
  cursor: "pointer",
};