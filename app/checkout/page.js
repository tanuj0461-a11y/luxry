"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
    const { items, clearCart } = useCart();
    const router = useRouter();
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const subtotal = items.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0,
    );

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);

        try {
            const response = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customer: {
                        email: formData.get("email"),
                        name: formData.get("name"),
                    },
                    shippingAddress: {
                        street: formData.get("address"),
                        city: formData.get("city"),
                        postalCode: formData.get("postalCode"),
                        country: formData.get("country"),
                    },
                    items: items.map((item) => ({
                        productId: String(item._id),
                        quantity: Number(item.quantity),
                    })),
                }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Unable to place your order.");
            }

            clearCart();
            window.alert(
                `Thank you for your order! Your order number is ${result.order.id}.`,
            );
            router.push("/");
        } catch (error) {
            setMessage(error.message || "Unable to place your order. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="min-h-screen bg-[#f8f7f4] px-5 py-14 text-[#171717] md:px-10 md:py-20">
            <div className="mx-auto max-w-6xl">
                <p className="text-xs tracking-[0.35em] text-[#9b7b43]">COMPLETE YOUR ORDER</p>
                <h1 className="mt-3 font-serif text-4xl md:text-5xl">Checkout</h1>

                {items.length === 0 ? (
                    <section className="mt-10 border border-[#e9e4da] bg-white px-6 py-16 text-center">
                        <h2 className="font-serif text-2xl">Your cart is empty</h2>
                        <p className="mt-3 text-sm text-gray-500">
                            Add an item to your cart before checking out.
                        </p>
                        <Link
                            href="/#collection"
                            className="mt-7 inline-block cursor-pointer bg-[#171717] px-7 py-3 text-xs tracking-widest text-[#d6b878] transition hover:bg-[#9b7b43]"
                        >
                            EXPLORE COLLECTION
                        </Link>
                    </section>
                ) : (
                    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
                        <form
                            method="post"
                            onSubmit={handleSubmit}
                            className="space-y-8 border border-[#e9e4da] bg-white p-6 md:p-8"
                        >
                            <section>
                                <h2 className="font-serif text-2xl">Contact information</h2>
                                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                    <label className="text-xs tracking-widest sm:col-span-2">
                                        EMAIL ADDRESS
                                        <input
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            required
                                            className="mt-2 w-full border border-[#ded8cb] px-4 py-3 text-sm tracking-normal outline-none transition focus:border-[#9b7b43]"
                                            placeholder="you@example.com"
                                        />
                                    </label>
                                    <label className="text-xs tracking-widest sm:col-span-2">
                                        FULL NAME
                                        <input
                                            type="text"
                                            name="name"
                                            autoComplete="name"
                                            required
                                            className="mt-2 w-full border border-[#ded8cb] px-4 py-3 text-sm tracking-normal outline-none transition focus:border-[#9b7b43]"
                                            placeholder="Your name"
                                        />
                                    </label>
                                </div>
                            </section>

                            <section>
                                <h2 className="font-serif text-2xl">Shipping address</h2>
                                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                    <label className="text-xs tracking-widest sm:col-span-2">
                                        STREET ADDRESS
                                        <input
                                            type="text"
                                            name="address"
                                            autoComplete="street-address"
                                            required
                                            className="mt-2 w-full border border-[#ded8cb] px-4 py-3 text-sm tracking-normal outline-none transition focus:border-[#9b7b43]"
                                            placeholder="Street address"
                                        />
                                    </label>
                                    <label className="text-xs tracking-widest">
                                        CITY
                                        <input
                                            type="text"
                                            name="city"
                                            autoComplete="address-level2"
                                            required
                                            className="mt-2 w-full border border-[#ded8cb] px-4 py-3 text-sm tracking-normal outline-none transition focus:border-[#9b7b43]"
                                        />
                                    </label>
                                    <label className="text-xs tracking-widest">
                                        POSTAL CODE
                                        <input
                                            type="text"
                                            name="postalCode"
                                            autoComplete="postal-code"
                                            required
                                            className="mt-2 w-full border border-[#ded8cb] px-4 py-3 text-sm tracking-normal outline-none transition focus:border-[#9b7b43]"
                                        />
                                    </label>
                                    <label className="text-xs tracking-widest sm:col-span-2">
                                        COUNTRY / REGION
                                        <input
                                            type="text"
                                            name="country"
                                            autoComplete="country-name"
                                            required
                                            className="mt-2 w-full border border-[#ded8cb] px-4 py-3 text-sm tracking-normal outline-none transition focus:border-[#9b7b43]"
                                        />
                                    </label>
                                </div>
                            </section>

                            <section className="border-t border-[#eee9df] pt-6">
                                <h2 className="font-serif text-2xl">Payment</h2>
                                <p className="mt-3 text-sm leading-6 text-gray-500">
                                    Payment processing is not configured. This order will be saved
                                    as unpaid; no payment details will be requested or charged.
                                </p>
                            </section>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full cursor-pointer bg-[#171717] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#d6b878] transition hover:bg-[#9b7b43] hover:text-white disabled:cursor-wait disabled:opacity-60"
                            >
                                {isSubmitting ? "PLACING ORDER..." : "PLACE ORDER"}
                            </button>

                            {message && (
                                <p role="alert" className="border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                    {message}
                                </p>
                            )}
                        </form>

                        <aside className="h-fit border border-[#e9e4da] bg-white p-6">
                            <h2 className="font-serif text-2xl">Order summary</h2>
                            <ul className="mt-5 divide-y divide-[#eee9df]">
                                {items.map((item) => (
                                    <li key={item._id} className="flex justify-between gap-4 py-4 text-sm">
                                        <span className="text-gray-600">
                                            {item.title} <span className="text-gray-400">× {item.quantity}</span>
                                        </span>
                                        <span className="shrink-0">
                                            ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-2 flex justify-between border-t border-[#eee9df] pt-5 text-sm">
                                <span>Subtotal</span>
                                <span className="font-semibold">${subtotal.toFixed(2)}</span>
                            </div>
                            <p className="mt-3 text-xs leading-5 text-gray-500">
                                Shipping and taxes are not included.
                            </p>
                            <Link
                                href="/cart"
                                className="mt-6 block cursor-pointer text-center text-xs tracking-widest text-[#9b7b43] underline"
                            >
                                RETURN TO CART
                            </Link>
                        </aside>
                    </div>
                )}
            </div>
        </main>
    );
}
