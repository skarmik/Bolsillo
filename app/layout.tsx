import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { ToastProvider } from "@/components/providers/ToastProvider";
import { WalletProvider } from "@/components/providers/WalletProvider";
import "./globals.css";

const bodyFont = localFont({
  src: "./fonts/InstrumentSans-Variable.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "400 700",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Bolsillo — Gastos personales",
  description: "Registra ingresos y gastos, controla tu presupuesto y consulta tu historial.",
  applicationName: "Bolsillo",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Bolsillo",
    statusBarStyle: "default",
  },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Bolsillo — Gastos personales",
    description: "Ingresos, gastos, presupuesto e historial en tu dispositivo.",
    type: "website",
    locale: "es_MX",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={bodyFont.variable}>
      <body>
        <WalletProvider>
          <ToastProvider>{children}</ToastProvider>
        </WalletProvider>
        <ServiceWorkerRegister />
        <noscript>
          <div className="noscript-note">
            Bolsillo necesita JavaScript para guardar tus movimientos en este dispositivo.
          </div>
        </noscript>
      </body>
    </html>
  );
}
