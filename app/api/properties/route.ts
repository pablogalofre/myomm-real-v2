"use client";import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, city, monthly_fee } = body;

    const { error } = await supabase.from("properties").insert([
      {
        name,
        city,
        monthly_fee,
        status: "active",
        country: "Colombia",
      },
    ]);

    if (error) {
      return new Response(JSON.stringify(error), { status: 500 });
    }

    return new Response(
      JSON.stringify({ message: "Propiedad creada correctamente" }),
      { status: 200 }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Error interno del servidor" }),
      { status: 500 }
    );
  }
}
