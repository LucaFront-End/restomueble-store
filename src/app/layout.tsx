import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { WixContextProvider } from "@/context/wixContext";
import { CataloguePopupProvider } from "@/context/cataloguePopupContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CataloguePopup from "@/components/CataloguePopup";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://josepja.com"),
  title: "Josepja | Muebles para restaurantes en CDMX | Mesas y sillas para restaurante",
  description: "En Josepja fabricamos Muebles para restaurantes en CDMX, incluyendo Mesas para restaurantes, mesas para cafetería y Mesas y Sillas para restaurante de uso rudo. Envíos a toda la República.",
  keywords: ["muebles restaurante", "sillas restaurante", "mesas restaurante", "mesas cafetería", "mobiliario", "fabricación México", "Josepja"],
  openGraph: {
    title: "Josepja | Muebles para restaurantes en CDMX | Mesas y sillas para restaurante",
    description: "En Josepja fabricamos Muebles para restaurantes en CDMX, incluyendo Mesas para restaurantes, mesas para cafetería y Mesas y Sillas para restaurante de uso rudo. Envíos a toda la República.",
    siteName: "Josepja",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={poppins.variable}>
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-RNQZWXL0NT"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-RNQZWXL0NT');
            `,
          }}
        />
      </head>
      <body className={poppins.className} style={{ paddingTop: "80px" }}>
        <WixContextProvider>
          <CataloguePopupProvider>
            <Navbar />
            {children}
            <Footer />
            <WhatsAppFloat />
            <CataloguePopup />
          </CataloguePopupProvider>
        </WixContextProvider>
      </body>
    </html>
  );
}
