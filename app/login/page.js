"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
    const [message, setMessage] = useState("");

    function handleSubmit() {
        setMessage("Sign-in is not available yet because authentication has not been configured.");
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f8f7f4] px-5 py-14 text-[#171717]">
            <section className="w-full max-w-md border border-[#e9e4da] bg-white p-8 shadow-sm md:p-10">
                <Link href="/" className="block text-center font-serif text-2xl tracking-[0.18em] text-[#9b7b43]">
                    Luxury
                </Link>
                <p className="mt-8 text-center text-xs tracking-[0.3em] text-[#9b7b43]">WELCOME BACK</p>
                <h1 className="mt-3 text-center font-serif text-3xl">Sign in to your account</h1>
                <p className="mt-3 text-center text-sm text-gray-500">
                    Access your account and keep your favorites close.
                </p>

                <div className="mt-8 space-y-5">
                    <div>
                        <label htmlFor="email" className="mb-2 block text-xs tracking-widest">
                            EMAIL ADDRESS
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="w-full border border-[#ded8cb] px-4 py-3 text-sm outline-none transition focus:border-[#9b7b43]"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="mb-2 block text-xs tracking-widest">
                            PASSWORD
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            className="w-full border border-[#ded8cb] px-4 py-3 text-sm outline-none transition focus:border-[#9b7b43]"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="w-full bg-[#171717] px-5 py-4 text-xs font-semibold tracking-[0.2em] text-[#d6b878] transition hover:bg-[#9b7b43] hover:text-white"
                    >
                        SIGN IN
                    </button>
                </div>

                {message && (
                    <p role="status" className="mt-5 border border-[#e9e4da] bg-[#f8f7f4] p-3 text-sm text-gray-600">
                        {message}
                    </p>
                )}

                <p className="mt-7 text-center text-sm text-gray-500">
                    New to Luxury?{" "}
                    <span className="text-[#9b7b43]">Account registration is coming soon.</span>
                </p>
            </section>
        </main>
    );
}
