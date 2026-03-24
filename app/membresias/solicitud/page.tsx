"use client";
import { Suspense } from "react";
import SolicitudContent from "./SolicitudContent";

export default function Page() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <SolicitudContent />
    </Suspense>
  );
}