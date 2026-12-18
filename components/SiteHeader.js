

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";

export default function SiteHeader() {
    const { itemCount } = useCart();
    const pathname = usePathname();
    const router = useRouter();

    const handleSearchIconClick = () => {
        if (pathname === "/") {
            window.dispatchEvent(new CustomEvent("luxury:focus-search"));
            const el = document.getElementById("page-search-box");
            el?.scrollIntoView({ behavior: "smooth", block: "center" });
            el?.focus();
            return;
        }

        router.push("/?focusSearch=1#page-search-box");
    };

    return (
        <header className="sticky top-0 z-50 border-b border-[#d6c8a5]/30 bg-[#111111] text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-3 py-4 sm:flex-nowrap sm:gap-5 sm:px-5 sm:py-5 md:px-10">
                <Link
                    href="/"
                    className="w-full shrink-0 text-center font-serif text-xl font-bold tracking-[0.18em] text-[#d6b878] sm:w-auto sm:text-left sm:text-2xl"
                >
                    Luxury
                </Link>

                <nav
                    aria-label="Main navigation"
                    className="flex w-full shrink-0 items-center justify-between gap-1.5 whitespace-nowrap text-[9px] text-gray-300 sm:ml-auto sm:w-auto sm:justify-start sm:gap-5 sm:text-xs md:text-sm"
                >
                    <Link href="/" className="transition hover:text-[#d6b878]">
                        Home
                    </Link>
                    <Link href="/#collection" className="transition hover:text-[#d6b878]">
                        Collection
                    </Link>
                    <Link href="/#about" className="transition hover:text-[#d6b878]">
                        About
                    </Link>
                    <Link
                        href="/login"
                        className="ml-1 text-[9px] tracking-widest text-gray-300 transition hover:text-[#d6b878] sm:ml-0 sm:text-xs"
                    >
                        SIGN IN
                    </Link>
                    <button
                        type="button"
                        aria-label="Focus search bar"
                        onClick={handleSearchIconClick}
                        className="cursor-pointer text-lg text-[#d6b878] transition hover:text-white"
                    >
                        ⌕
                    </button>
                    <Link
                        href="/cart"
                        aria-label={`Shopping cart, ${itemCount} items`}
                        className="relative flex items-center gap-1 text-[#d6b878] transition hover:text-white sm:gap-2"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            className="h-4 w-4 sm:h-5 sm:w-5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 2-1.6L21 8H6" />
                            <circle cx="10" cy="20" r="1" />
                            <circle cx="18" cy="20" r="1" />
                        </svg>
                        <span className="text-[9px] tracking-widest sm:text-xs">CART</span>
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d6b878] px-1 text-[10px] font-semibold text-black">
                            {itemCount}
                        </span>
                    </Link>
                </nav>
            </div>
        </header>
    );
}
