import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const { data: property, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.log("ERROR PROPERTY:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data: images, error: imgError } = await supabase
    .from("property_images")
    .select("*")
    .eq("property_id", id)
    .order("sort_order");

  if (imgError) {
    console.log("ERROR IMAGES:", imgError);
  }

  return NextResponse.json({
    property,
    images,
  });
}