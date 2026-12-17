import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Tu Carrito | Josepja",
    description: "Revisa los productos seleccionados en tu carrito de compras Josepja.",
    alternates: {
        canonical: "/carrito",
    },
    robots: {
        index: false,
        follow: false,
    },
};

export default function CarritoLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
