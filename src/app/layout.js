import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Poppins } from "next/font/google";

export const metadata = {
  title: "Elena Mejía - Planificación Financiera",
  description:
    "Especialista en planificación financiera e inversión internacional. Estrategias para organizar tu dinero, invertir globalmente y construir patrimonio a largo plazo.",
  keywords:
    "planificación financiera, inversión internacional, inversiones globales, asesoría financiera, planificación patrimonial, retiro",
  authors: [{ name: "Elena Mejía" }],
  robots: "index, follow",
  openGraph: {
    title: "Elena Mejía - Planificación Financiera",
    description:
      "Organiza tu dinero, invierte globalmente y construye un patrimonio sólido a largo plazo.",
    url: "https://elenamejia.anvetcard.com",
    images: [
      {
        url: "https://elenamejia.anvetcard.com/assets/images/shared.png",
        alt: "Elena Mejía - Planificación Financiera",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elena Mejía - Planificación Financiera",
    description:
      "Estrategias financieras globales para proteger y hacer crecer tu patrimonio.",
    images: ["https://elenamejia.anvetcard.com/assets/images/shared.png"],
  },
  icons: {
    icon: "/assets/icons/favicon.ico",
    shortcut: "/assets/icons/favicon.ico",
    apple: "/assets/icons/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  const menuConfig = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#services" },
    { label: "Inversiones", href: "#galeria" },
  ];

  const footerLinks = [...menuConfig];

  return (
    <html lang="es">
      <body
        suppressHydrationWarning
        className={`${poppins.className} min-h-screen flex flex-col bg-primary text-light`}
      >
        <Navbar
          bgColor="bg-light"
          textColor="text-primary"
          borderColor="border-none"
          logoSrc="/assets/images/logo_t.png"
          menuItems={menuConfig}
          linkTextSize="text-size-2"
          navTextSize="text-size-4"
          mobileMenuBg="bg-primary"
          mobileMenuTextColor="text-light"
          mobileIconColor="text-light"
          mobileIconSize="w-10 h-10"
          customMobileIcon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8 text-secondary shadow-md shadow-secondary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          }
        />

        <main>{children}</main>

        <Footer
          bgColor="bg-light"
          bgSecondColor="bg-primary"
          textColor="text-primary font-semibold"
          borderColor="border-secondary"
          footerLinks={[
            { label: "Inicio", href: "#inicio" },
            { label: "Servicios", href: "#services" },
            { label: "Inversiones", href: "#galeria" },
          ]}
          linkTextSize="text-size-1"
          footerLogo="/assets/images/logo_t.png"
          copyrightText="© 2026 Anvetcorp SAS. Todos los derechos reservados."
          copyrightColor="text-light"
          copyrightSize="text-size-2"
        />
      </body>
    </html>
  );
}