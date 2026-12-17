import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mi Cuenta | Josepja",
    description: "Inicia sesión o administra tus pedidos y perfil de cliente en Josepja.",
    alternates: {
        canonical: "/cuenta",
    },
    robots: {
        index: false,
        follow: false,
    },
};

export default function CuentaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
