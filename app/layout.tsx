import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "MyOMM",
  description: "Propiedades y membresías premium",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          background: "#f8fafc",
          color: "#111827",
        }}
      >
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}