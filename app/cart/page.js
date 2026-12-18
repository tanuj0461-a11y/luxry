"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
    const { items, updateQuantity, removeFromCart } = useCart();
    const subtotal = items.reduce(
        (total, item) => total + Number(item.price) * Number(item.quantity),
        0,
    );

    return (
        <main className="min-h-screen bg-[#f8f7f4] px-5 py-14 text-[#171717] md:px-10 md:py-20">
            <div className="mx-auto max-w-5xl">
                <p className="text-xs tracking-[0.35em] text-[#9b7b43]">YOUR SELECTION</p>
                <h1 className="mt-3 font-serif text-4xl md:text-5xl">Shopping Cart</h1>

                {items.length === 0 ? (
                    <div className="mt-10 border border-[#e9e4da] bg-white px-6 py-16 text-center">
                        <p className="font-serif text-2xl">Your cart is waiting to be filled.</p>
                        <p className="mt-3 text-sm text-gray-500">
                            Discover something special in our collection.
                        </p>
                        <Link
                            href="/#collection"
                            className="mt-7 inline-block bg-[#171717] px-7 py-3 text-xs tracking-widest text-[#d6b878] transition hover:bg-[#9b7b43]"
                        >
                            EXPLORE COLLECTION
                        </Link>
                    </div>
                ) : (
                    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
                        <div className="divide-y divide-[#e9e4da] border-y border-[#e9e4da] bg-white px-5">
                            {items.map((item) => (
                                <article key={item._id} className="flex flex-col gap-5 py-5 sm:flex-row">
                                    <Link
                                        href={`/products/${item._id}`}
                                        className="h-48 w-full shrink-0 overflow-hidden bg-[#efede8] sm:h-36 sm:w-32"
                                    >
                                        <img
                                            src={item.image || "/placeholder.png"}
                                            alt={item.title}
                                            className="h-full w-full object-cover"
                                        />
                                    </Link>
                                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                        <div>
                                            <p className="text-[10px] tracking-widest text-[#9b7b43]">
                                                {item.category}
                                            </p>
                                            <Link
                                                href={`/products/${item._id}`}
                                                className="mt-1 inline-block font-serif text-lg hover:text-[#9b7b43]"
                                            >
                                                {item.title}
                                            </Link>
                                            <p className="mt-1 text-sm text-gray-500">
                                                ${Number(item.price).toFixed(2)} each
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <label className="sr-only" htmlFor={`quantity-${item._id}`}>
                                                Quantity for {item.title}
                                            </label>
                                            <input
                                                id={`quantity-${item._id}`}
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(event) => {
                                                    const quantity = Number(event.target.value);
                                                    if (Number.isInteger(quantity) && quantity > 0) {
                                                        updateQuantity(item._id, quantity);
                                                    }
                                                }}
                                                className="w-16 border border-[#ded8cb] px-2 py-2 text-center text-sm"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeFromCart(item._id)}
                                                className="text-xs text-gray-500 underline hover:text-red-700"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <aside className="h-fit self-start border border-[#e9e4da] bg-white p-6 lg:sticky lg:top-28">
                            <h2 className="font-serif text-2xl">Order summary</h2>
                            <div className="mt-6 flex justify-between border-t border-[#eee9df] pt-5 text-sm">
                                <span>Subtotal</span>
                                <span className="font-semibold">${subtotal.toFixed(2)}</span>
                            </div>
                            <p className="mt-3 text-xs leading-5 text-gray-500">
                                Shipping and taxes are calculated at checkout.
                            </p>
                            <Link
                                href="/checkout"
                                className="mt-7 block w-full cursor-pointer bg-[#171717] px-5 py-4 text-center text-xs tracking-widest text-[#d6b878] transition hover:bg-[#9b7b43]"
                            >
                                PROCEED TO CHECKOUT
                            </Link>
                            <Link
                                href="/#collection"
                                className="mt-5 block text-center text-xs tracking-widest text-[#9b7b43] underline"
                            >
                                CONTINUE SHOPPING
                            </Link>
                        </aside>
                    </div>
                )}
            </div>
        </main>
    );
}
