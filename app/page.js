// -----------------------------------------------------------------------------------------
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

// Optional overrides for specific product titles (falls back to product.image from DB)
const productImages = {
    // FOOTWEAR
    "Blue Sneakers": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    "Running Pro Trainers": "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
    "Leather Formal Shoes": "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80",
    "Canvas Slip-Ons": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
    "Basketball Shoes": "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    "Hiking Boots": "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80",
    "Comfort Slippers": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=80",
    "Sports Sandals": "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",

    // CLOTHING
    "Black Slim Fit Jeans": "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
    "Cotton Red T-Shirt": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    "Winter Wool Coat": "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
    "Graphic Hoodie": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    "Casual Flannel Shirt": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    "Sports Zip Jacket": "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
    "Classic Chino Pants": "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
    "Denim Jacket": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",

    // ELECTRONICS
    "Wireless Headphones": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    "Smart Fitness Watch": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    "Bluetooth Speaker": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    "Gaming Mechanical Keyboard": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    "Wireless Mouse": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
    "4K Action Camera": "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80",
    "Fast Charging Power Bank": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
    "Wireless Earbuds": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",

    // HOME & KITCHEN
    "Coffee Maker": "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80",
    "Cast Iron Frying Pan": "https://images.unsplash.com/photo-1584990347449-a2d4d5704832?auto=format&fit=crop&w=800&q=80",
    "Non-Stick Cookware Set": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
    "Electric Air Fryer": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    "Insulated Water Bottle": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
    "Memory Foam Pillow": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80",
    "LED Desk Lamp": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    "Electric Kettle": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",

    // ACCESSORIES
    "Leather Wallet": "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    "Aviator Sunglasses": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    "Travel Backpack": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    "Chronograph Wristwatch": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
    "Winter Beanie": "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80",
    "Silk Neck Tie": "https://images.unsplash.com/photo-1589756823695-278bc923f962?auto=format&fit=crop&w=800&q=80",
    "Leather Belt": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
    "Premium Wrist Band": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
};

const PAGE_SIZE = 24;

export default function Home() {
    const { addToCart } = useCart();
    const [allProducts, setAllProducts] = useState([]);
    const [aiResults, setAiResults] = useState(null);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [loading, setLoading] = useState(true);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState("");
    const searchInputRef = useRef(null);
    const productsGridRef = useRef(null);
    const wasSearchingRef = useRef(false);

    // Keep page search in sync with navbar search, focus event, and initial URL query
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const initialQuery = params.get("q") || "";
        const shouldFocus = params.get("focusSearch") === "1";

        const initialQueryTimer = window.setTimeout(() => {
            if (initialQuery) {
                setSearch(initialQuery);
            }
            if (shouldFocus) {
                searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                searchInputRef.current?.focus();
            }
        }, 0);

        const handleSearch = (event) => {
            setSearch(event.detail?.query || "");
            setVisibleCount(PAGE_SIZE);
        };

        const handleFocusSearch = () => {
            searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            searchInputRef.current?.focus();
        };

        window.addEventListener("luxury:search", handleSearch);
        window.addEventListener("luxury:focus-search", handleFocusSearch);
        return () => {
            window.clearTimeout(initialQueryTimer);
            window.removeEventListener("luxury:search", handleSearch);
            window.removeEventListener("luxury:focus-search", handleFocusSearch);
        };
    }, []);

    // Fetch all initial products from MongoDB API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("/api/products");

                if (!res.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await res.json();

                if (!data.success) {
                    throw new Error(data.message || "Unable to load products");
                }

                setAllProducts(data.products || []);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Debounced AI Semantic Search (/api/ai-search)
    useEffect(() => {
        const trimmed = search.trim();

        if (!trimmed) {
            setAiResults(null);
            setIsSearching(false);
            return;
        }

        setIsSearching(true);

        const timer = setTimeout(async () => {
            try {
                const res = await fetch("/api/ai-search", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ query: trimmed }),
                });

                if (!res.ok) {
                    throw new Error("AI search request failed");
                }

                const data = await res.json();
                if (Array.isArray(data)) {
                    setAiResults(data);
                }
            } catch (err) {
                console.error("AI search error:", err);
                setAiResults([]);
            } finally {
                setIsSearching(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    useEffect(() => {
        const wasSearching = wasSearchingRef.current;

        if (wasSearching && !isSearching && search.trim()) {
            requestAnimationFrame(() => {
                productsGridRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            });
        }

        wasSearchingRef.current = isSearching;
    }, [isSearching, search]);

    // Get unique categories from all products
    const categories = useMemo(() => {
        return ["All", ...new Set(allProducts.map((product) => product.category).filter(Boolean))];
    }, [allProducts]);

    // Search and filter products
    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return allProducts.filter((product) => {
                return category === "All" || product.category === category;
            });
        }

        const sourceProducts = aiResults !== null ? aiResults : allProducts;

        return sourceProducts.filter((product) => {
            const matchesCategory = category === "All" || product.category === category;
            const matchesFallback =
                aiResults !== null ||
                (product.title || "").toLowerCase().includes(query) ||
                (product.description || "").toLowerCase().includes(query);

            return matchesCategory && matchesFallback;
        });
    }, [allProducts, aiResults, search, category]);

    const visibleProducts = useMemo(() => {
        return filteredProducts.slice(0, visibleCount);
    }, [filteredProducts, visibleCount]);

    return (
        <main className="min-h-screen bg-[#f8f7f4] text-[#171717]">
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#171717] px-5 py-24 text-center text-white md:py-32">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(190,155,91,0.14),_transparent_65%)]" />

                <div className="relative mx-auto max-w-3xl">
                    <p className="mb-6 text-xs font-medium tracking-[0.45em] text-[#d6b878]">
                        THE ART OF ELEGANCE
                    </p>

                    <h1 className="font-serif text-[2.25rem] leading-tight sm:text-5xl md:text-7xl">
                        Discover the
                        <span className="block italic text-[#d6b878]">Extraordinary.</span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
                        Explore a curated collection of timeless fashion, premium electronics and
                        everyday essentials. Experience luxury in every detail.
                    </p>

                    <a
                        href="#collection"
                        className="mt-10 inline-block bg-[#d6b878] px-9 py-4 text-xs font-semibold tracking-[0.2em] text-black transition hover:bg-white"
                    >
                        DISCOVER COLLECTION
                    </a>
                </div>
            </section>

            {/* COLLECTION SECTION */}
            <section id="collection" className="mx-auto max-w-7xl px-5 py-16 md:px-10">
                <div className="mb-10 text-center">
                    <p className="mb-3 text-xs tracking-[0.35em] text-[#a58a56]">
                        CURATED FOR YOU
                    </p>

                    <h2 className="font-serif text-4xl md:text-5xl">Our Collection</h2>

                    <p className="mt-4 text-sm text-gray-500">
                        Discover products selected for quality and style.
                    </p>
                </div>

                {/* SEARCH BAR */}
                <div className="mx-auto mb-8 max-w-2xl scroll-mt-28">
                    <div className="flex items-center border border-[#ded8cb] bg-white px-5 py-4 shadow-sm transition focus-within:border-[#b99a60]">
                        <span className="mr-3 text-xl text-[#a58a56]">⌕</span>

                        <input
                            ref={searchInputRef}
                            id="page-search-box"
                            type="text"
                            placeholder="Search products by name or description..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setVisibleCount(PAGE_SIZE);
                            }}
                            className="min-w-0 w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setAiResults(null);
                                    setVisibleCount(PAGE_SIZE);
                                }}
                                className="ml-3 cursor-pointer text-sm text-gray-500 hover:text-black"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    {isSearching && (
                        <p className="mt-2 text-center text-xs tracking-wider text-[#a58a56]">
                            Searching with AI...
                        </p>
                    )}
                </div>

                {/* CATEGORY FILTER */}
                <div className="mb-12 flex flex-wrap justify-center gap-3">
                    {categories.map((item) => (
                        <button
                            type="button"
                            key={item}
                            onClick={() => {
                                setCategory(item);
                                setVisibleCount(PAGE_SIZE);
                            }}
                            className={`cursor-pointer border px-5 py-2.5 text-xs tracking-wider transition ${
                                category === item
                                    ? "border-[#171717] bg-[#171717] text-[#d6b878]"
                                    : "border-[#ded8cb] bg-white text-gray-600 hover:border-[#b99a60] hover:text-black"
                            }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <div className="mb-6 flex justify-end border-b border-[#ded8cb] pb-4">
                    <p className="hidden text-xs tracking-widest text-[#a58a56] sm:block">
                        PREMIUM COLLECTION
                    </p>
                </div>

                {/* LOADING */}
                {loading && (
                    <div className="py-24 text-center">
                        <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-[#d6b878] border-t-transparent" />
                        <p className="text-sm tracking-widest text-gray-500">
                            LOADING COLLECTION...
                        </p>
                    </div>
                )}

                {/* ERROR */}
                {!loading && error && (
                    <div className="py-20 text-center">
                        <p className="text-lg text-red-600">{error}</p>
                        <p className="mt-2 text-sm text-gray-500">
                            Please check your API and database connection.
                        </p>
                    </div>
                )}

                {/* PRODUCT GRID */}
                {!loading && !error && visibleProducts.length > 0 && (
                    <div id="products-grid" ref={productsGridRef} className="scroll-mt-28">
                        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {visibleProducts.map((product) => (
                                <div
                                    key={product._id}
                                    className="group overflow-hidden border border-[#e9e4da] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c2a56d] hover:shadow-xl"
                                >
                                    {/* PRODUCT IMAGE */}
                                    <Link
                                        href={`/products/${product._id}`}
                                        className="relative block h-64 cursor-pointer overflow-hidden bg-[#efede8]"
                                    >
                                        <img
                                            src={
                                                productImages[product.title] ||
                                                product.image ||
                                                "/placeholder.png"
                                            }
                                            alt={product.title}
                                            loading="lazy"
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = "/placeholder.png";
                                            }}
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                        />
                                    </Link>

                                    {/* PRODUCT DETAILS */}
                                    <div className="p-5">
                                        <h3 className="font-serif text-xl transition group-hover:text-[#a58a56]">
                                            {product.title}
                                        </h3>

                                        <p className="mt-2 min-h-[42px] text-xs leading-6 text-gray-500">
                                            {product.description}
                                        </p>

                                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#eee9df] pt-4">
                                            <p className="font-serif text-xl font-semibold text-[#9b7b43]">
                                                ${Number(product.price).toFixed(2)}
                                            </p>

                                            <Link
                                                href={`/products/${product._id}`}
                                                className="cursor-pointer border border-[#171717] px-3 py-2 text-center text-[10px] tracking-widest transition hover:bg-[#171717] hover:text-[#d6b878]"
                                            >
                                                VIEW ITEM
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => addToCart(product)}
                                                className="cursor-pointer bg-[#171717] px-3 py-2 text-[10px] tracking-widest text-[#d6b878] transition hover:bg-[#9b7b43] hover:text-white"
                                            >
                                                ADD
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* LOAD MORE BUTTON */}
                        {visibleCount < filteredProducts.length && (
                            <div className="mt-14 text-center">
                                <button
                                    type="button"
                                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                                    className="cursor-pointer border border-[#171717] bg-[#171717] px-9 py-4 text-xs font-semibold tracking-[0.2em] text-[#d6b878] transition hover:bg-transparent hover:text-[#171717]"
                                >
                                    LOAD MORE PRODUCTS
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* NO PRODUCTS */}
                {!loading && !error && filteredProducts.length === 0 && (
                    <div className="py-24 text-center">
                        <p className="font-serif text-3xl">No products found</p>

                        <p className="mt-3 text-sm text-gray-500">
                            Try another search or category.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setAiResults(null);
                                setCategory("All");
                                setVisibleCount(PAGE_SIZE);
                            }}
                            className="mt-6 cursor-pointer bg-[#171717] px-7 py-3 text-xs tracking-widest text-[#d6b878] hover:bg-[#9b7b43]"
                        >
                            CLEAR FILTERS
                        </button>
                    </div>
                )}
            </section>

            {/* ABOUT SECTION */}
            <section id="about" className="bg-[#eae5da] px-5 py-16 text-center">
                <p className="mb-4 text-xs tracking-[0.4em] text-[#9b7b43]">
                    OUR PHILOSOPHY
                </p>

                <h2 className="font-serif text-3xl md:text-4xl">
                    Luxury is in the Details.
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600">
                    At luxury, we believe great products combine quality, timeless design and
                    exceptional experiences. Discover a collection made for modern living.
                </p>
            </section>

            {/* FOOTER */}
            <footer className="bg-[#111111] px-5 py-10 text-center text-white">
                <h2 className="font-serif text-2xl tracking-[0.2em] text-[#d6b878]">
                    Luxury
                </h2>

                <p className="mt-3 text-xs tracking-widest text-gray-500">
                    ELEGANCE IN EVERY DETAIL
                </p>

                <div className="mt-7 border-t border-gray-800 pt-6">
                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} Luxury. All rights reserved.
                    </p>
                </div>
            </footer>
        </main>
    );
}
