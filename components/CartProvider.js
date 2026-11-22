"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "luxury-cart";
const EMPTY_CART = [];
const subscribers = new Set();
let cartSnapshot = EMPTY_CART;
let cartInitialized = false;

function readStoredCart() {
    try {
        const storedCart = window.localStorage.getItem(STORAGE_KEY);
        const parsedCart = storedCart ? JSON.parse(storedCart) : [];

        if (!Array.isArray(parsedCart)) {
            throw new Error("Stored cart must be an array");
        }

        return parsedCart
            .filter(
                (item) =>
                    item &&
                    item._id &&
                    Number.isInteger(Number(item.quantity)) &&
                    Number(item.quantity) > 0,
            )
            .map((item) => ({ ...item, quantity: Number(item.quantity) }));
    } catch (error) {
        console.error("Unable to load the saved cart:", error);
        return EMPTY_CART;
    }
}

function getCartSnapshot() {
    if (typeof window === "undefined") return EMPTY_CART;

    if (!cartInitialized) {
        cartSnapshot = readStoredCart();
        cartInitialized = true;
    }

    return cartSnapshot;
}

function getServerCartSnapshot() {
    return EMPTY_CART;
}

function subscribe(listener) {
    subscribers.add(listener);

    if (subscribers.size === 1) {
        window.addEventListener("storage", handleStorageChange);
    }

    return () => {
        subscribers.delete(listener);

        if (subscribers.size === 0) {
            window.removeEventListener("storage", handleStorageChange);
        }
    };
}

function handleStorageChange(event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;

    cartSnapshot = readStoredCart();
    cartInitialized = true;
    subscribers.forEach((listener) => listener());
}

function updateCart(update) {
    cartSnapshot = update(getCartSnapshot());
    cartInitialized = true;

    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartSnapshot));
    } catch (error) {
        console.error("Unable to save the cart:", error);
    }

    subscribers.forEach((listener) => listener());
}

export function CartProvider({ children }) {
    const items = useSyncExternalStore(subscribe, getCartSnapshot, getServerCartSnapshot);

    function addToCart(product) {
        updateCart((currentItems) => {
            const existingItem = currentItems.find(
                (item) => String(item._id) === String(product._id),
            );

            if (existingItem) {
                return currentItems.map((item) =>
                    String(item._id) === String(product._id)
                        ? { ...item, quantity: Number(item.quantity) + 1 }
                        : item,
                );
            }

            return [...currentItems, { ...product, quantity: 1 }];
        });
    }

    function updateQuantity(productId, quantity) {
        updateCart((currentItems) =>
            quantity < 1
                ? currentItems.filter((item) => String(item._id) !== String(productId))
                : currentItems.map((item) =>
                      String(item._id) === String(productId) ? { ...item, quantity } : item,
                  ),
        );
    }

    function removeFromCart(productId) {
        updateCart((currentItems) =>
            currentItems.filter((item) => String(item._id) !== String(productId)),
        );
    }

    function clearCart() {
        updateCart(() => []);
    }

    const itemCount = items.reduce((total, item) => total + Number(item.quantity), 0);
    const value = { items, itemCount, addToCart, updateQuantity, removeFromCart, clearCart };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }

    return context;
}
