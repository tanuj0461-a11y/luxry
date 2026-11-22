"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCart } from "@/components/CartProvider";

export default function ProductPage() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [added, setAdded] = useState(false);

    useEffect(() => {
        let cancelled = false;

        async function loadProduct() {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(`/api/products/${encodeURIComponent(id)}`);
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Unable to load this product.");
                }

                if (!cancelled) setProduct(data.product);
            } catch (loadError) {
                if (!cancelled) setError(loadError.message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadProduct();

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (loading) {
        return (
            <main className="min-h-screen bg-[#f8f7f4] px-5 py-24 text-center text-[#171717]">
                <p className="text-sm tracking-widest text-[#9b7b43]">LOADING PRODUCT...</p>
            </main>
        );
    }

    if (error || !product) {
        return (
            <main className="min-h-screen bg-[#f8f7f4] px-5 py-24 text-center text-[#171717]">
                <p className="font-serif text-3xl">{error || "Product not found"}</p>
                <Link href="/#collection" className="mt-6 inline-block cursor-pointer text-sm text-[#9b7b43] underline">
                    Return to the collection
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#f8f7f4] px-5 py-12 text-[#171717] md:px-10 md:py-20">
            <div className="mx-auto max-w-6xl">
                <Link href="/#collection" className="cursor-pointer text-xs tracking-widest text-[#9b7b43] hover:text-black">
                    ← BACK TO COLLECTION
                </Link>

                <div className="mt-8 grid gap-10 bg-white p-5 shadow-sm md:grid-cols-2 md:gap-16 md:p-10">
                    <div className="overflow-hidden bg-[#efede8]">
                        <img
                            src={product.image || "/placeholder.png"}
                            alt={product.title}
                            className="h-full min-h-[320px] w-full object-cover md:min-h-[520px]"
                        />
                    </div>

                    <div className="flex flex-col justify-center py-4">
                        <p className="text-xs tracking-[0.3em] text-[#9b7b43]">
                            {product.category}
                        </p>
                        <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
                            {product.title}
                        </h1>
                        <p className="mt-6 text-2xl font-semibold text-[#9b7b43]">
                            ${Number(product.price).toFixed(2)}
                        </p>
                        <p className="mt-6 text-sm leading-7 text-gray-600">
                            {product.description}
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                addToCart(product);
                                setAdded(true);
                            }}
                            className="mt-10 w-full cursor-pointer bg-[#171717] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#d6b878] transition hover:bg-[#9b7b43] hover:text-white"
                        >
                            {added ? "ADDED TO CART" : "ADD TO CART"}
                        </button>
                        {added && (
                            <Link href="/cart" className="mt-4 cursor-pointer text-center text-sm text-[#9b7b43] underline">
                                View your cart
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
