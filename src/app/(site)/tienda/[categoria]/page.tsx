import { getWixServerClient } from "@/lib/wixClientServer";
import { getCollectionBySlug, getAllCollectionSlugs, COLLECTIONS, OFERTAS_COLLECTION } from "@/lib/wixCollections";
import { getAllProducts } from "@/lib/wixProducts";
import { notFound } from "next/navigation";
import { CatalogueHero } from "@/components/catalogue/CatalogueHero";
import { ProductCard } from "@/components/catalogue/ProductCard";
import ConjuntosFilters, { type ConjuntoProduct } from "@/components/catalogue/ConjuntosFilters";
import Link from "next/link";
import type { Metadata } from "next";

export const revalidate = 60;

interface PageProps {
    params: Promise<{ categoria: string }>;
}

async function getProducts(collectionId?: string) {
    try {
        const items = await getAllProducts();
        if (collectionId) {
            return items.filter((p) => p.collectionIds?.includes(collectionId));
        }
        return items;
    } catch (error) {
        console.error("❌ Error fetching products:", error);
        return [];
    }
}

export async function generateStaticParams() {
    try {
        return getAllCollectionSlugs().map((slug) => ({ categoria: slug }));
    } catch (e) {
        console.error("Error fetching collection slugs:", e);
        return [];
    }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { categoria } = await params;
    const collection = getCollectionBySlug(categoria);
    if (!collection) return { title: "Colección no encontrada | Josepja" };
    const title = `${collection.name} | Josepja — Mobiliario Premium`;
    const canonicalPath = `/tienda/${collection.slug}`;
    return {
        title,
        description: collection.description,
        alternates: {
            canonical: canonicalPath,
        },
        openGraph: {
            title,
            description: collection.description,
            url: canonicalPath,
            siteName: "Josepja",
            locale: "es_MX",
            type: "website",
        },
    };
}

export default async function TiendaCategoriaPage({ params }: PageProps) {
    const { categoria } = await params;
    const collection = getCollectionBySlug(categoria);

    if (!collection) notFound();

    const allProducts = await getProducts();
    const products = collection.wixId
        ? allProducts.filter((p) => p.collectionIds?.includes(collection.wixId!))
        : categoria === "ofertas"
            ? allProducts.filter(p =>
                p.priceData?.formatted?.discountedPrice &&
                p.priceData?.formatted?.discountedPrice !== p.priceData?.formatted?.price
            )
            : allProducts;

    const hasOfertas = allProducts.some(p =>
        p.priceData?.formatted?.discountedPrice &&
        p.priceData?.formatted?.discountedPrice !== p.priceData?.formatted?.price
    );
    const visibleCollections = [...COLLECTIONS, OFERTAS_COLLECTION];

    return (
        <main className="bg-white min-h-screen">
            <CatalogueHero
                title={collection.name}
                subtitle={collection.description}
                productCount={products.length}
            />

            {/* Breadcrumb */}
            <div className="w-full max-w-7xl mx-auto px-4 md:px-6 pt-8" style={{ width: '100%' }}>
                <nav className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-400">
                    <Link href="/" className="hover:text-[var(--accent)] transition-colors">Inicio</Link>
                    <span>→</span>
                    <Link href="/tienda" className="hover:text-[var(--accent)] transition-colors">Tienda</Link>
                    <span>→</span>
                    <span className="text-[var(--text-primary)]">{collection.name}</span>
                </nav>
            </div>

            {/* Category Navigation */}
            <div className="sticky top-[80px] z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 mt-6">
                <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
                    <div className="flex items-center gap-2 py-4 overflow-x-auto no-scrollbar">
                        <Link
                            href="/tienda"
                            className="shrink-0 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-300"
                        >
                            Todos
                        </Link>
                        {visibleCollections.map((cat) => (
                            <Link
                                key={cat.slug}
                                href={`/tienda/${cat.slug}`}
                                className={`shrink-0 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${cat.slug === categoria
                                    ? "bg-[var(--brand-navy)] text-white"
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    }`}
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Products: Conjuntos uses special layout with model tabs + type filter */}
            {categoria === "conjuntos" ? (
                <ConjuntosFilters
                    products={products.map((p): ConjuntoProduct => ({
                        id: p._id || "",
                        name: p.name || "Producto",
                        slug: p.slug || "",
                        imageUrl: p.media?.mainMedia?.image?.url || "/placeholder-product.png",
                        price: p.priceData?.formatted?.price || "$0",
                        discountedPrice: p.priceData?.formatted?.discountedPrice || undefined,
                        inStock: p.stock?.inStock ?? true,
                        isOnSale: !!(p.priceData?.formatted?.discountedPrice && p.priceData?.formatted?.discountedPrice !== p.priceData?.formatted?.price),
                    }))}
                />
            ) : (
                <section className="py-12 md:py-20 px-6 bg-white">
                    <div className="w-full max-w-7xl mx-auto" style={{ width: '100%' }}>
                        <div className="mb-12 flex justify-between items-center">
                            <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
                                Colección: {collection.name}
                            </span>
                            <span className="text-xs font-medium uppercase tracking-widest text-gray-400">
                                {products.length} {products.length === 1 ? "Pieza" : "Piezas"}
                            </span>
                        </div>

                        {products.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-20">
                                {products.map((product, index) => (
                                    <ProductCard key={product._id} product={product} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-32 bg-gray-50 rounded-2xl">
                                <p className="text-xl text-[var(--text-secondary)] font-light mb-6">
                                    {categoria === "ofertas"
                                        ? "Próximamente"
                                        : collection.wixId
                                            ? "Todavía no hay productos en esta colección."
                                            : "Esta colección aún no está vinculada a Wix."}
                                </p>
                                {categoria === "ofertas" ? (
                                    <p className="text-sm text-gray-400 mb-6">
                                        Estamos preparando las mejores ofertas para ti. ¡Vuelve pronto!
                                    </p>
                                ) : null}
                                <Link
                                    href="/tienda"
                                    className="inline-block border-b border-black text-black text-sm font-bold tracking-widest uppercase pb-1 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                                >
                                    Ver Todas las Colecciones
                                </Link>
                            </div>
                        )}
                    </div>
                </section>
            )}
        </main>
    );
}
