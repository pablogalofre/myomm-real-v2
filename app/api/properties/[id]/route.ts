import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  // Traer propiedad
  const { data: property, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.log("ERROR PROPERTY:", error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  // Traer imágenes
  const { data: images } = await supabase
    .from("property_images")
    .select("*")
    .eq("property_id", id);

  return NextResponse.json({
    property,
    images,
  });
}