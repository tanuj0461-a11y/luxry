import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";

const MAX_ORDER_ITEMS = 50;
const MAX_ITEM_QUANTITY = 1000;

function errorResponse(message, status) {
    return Response.json({ success: false, message }, { status });
}

function isValidText(value, maxLength) {
    return typeof value === "string" && value.trim().length > 0 && value.trim().length <= maxLength;
}

export async function POST(request) {
    let payload;

    try {
        payload = await request.json();
    } catch {
        return errorResponse("Request body must be valid JSON.", 400);
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        return errorResponse("Invalid order details.", 400);
    }

    const customer = payload.customer;
    const address = payload.shippingAddress;
    const email = typeof customer?.email === "string" ? customer.email.trim().toLowerCase() : "";

    if (
        !isValidText(customer?.name, 120) ||
        !isValidText(email, 254) ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return errorResponse("Enter a valid name and email address.", 400);
    }

    if (
        !isValidText(address?.street, 200) ||
        !isValidText(address?.city, 120) ||
        !isValidText(address?.postalCode, 32) ||
        !isValidText(address?.country, 100)
    ) {
        return errorResponse("Complete all required shipping address fields.", 400);
    }

    if (
        !Array.isArray(payload.items) ||
        payload.items.length < 1 ||
        payload.items.length > MAX_ORDER_ITEMS
    ) {
        return errorResponse(`An order must contain between 1 and ${MAX_ORDER_ITEMS} items.`, 400);
    }

    const requestedItems = [];
    const productIds = new Set();

    for (const item of payload.items) {
        if (
            !item ||
            typeof item.productId !== "string" ||
            !mongoose.Types.ObjectId.isValid(item.productId) ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1 ||
            item.quantity > MAX_ITEM_QUANTITY
        ) {
            return errorResponse("One or more cart items are invalid.", 400);
        }

        const productId = item.productId.toLowerCase();

        if (productIds.has(productId)) {
            return errorResponse("Cart items must not contain duplicate products.", 400);
        }

        productIds.add(productId);
        requestedItems.push({ productId, quantity: item.quantity });
    }

    try {
        await connectDB();

        const products = await Product.find({
            _id: { $in: requestedItems.map((item) => item.productId) },
        })
            .select("_id title category image price")
            .lean();
        const productsById = new Map(products.map((product) => [String(product._id), product]));

        if (requestedItems.some((item) => !productsById.has(item.productId))) {
            return errorResponse("One or more products are no longer available.", 404);
        }

        let subtotalCents = 0;
        const orderItems = requestedItems.map(({ productId, quantity }) => {
            const product = productsById.get(productId);
            const unitPriceCents = Math.round(Number(product.price) * 100);

            if (!Number.isSafeInteger(unitPriceCents) || unitPriceCents < 0) {
                throw new Error(`Product ${productId} has an invalid price`);
            }

            const lineTotalCents = unitPriceCents * quantity;
            subtotalCents += lineTotalCents;

            if (!Number.isSafeInteger(subtotalCents)) {
                throw new Error("Order total exceeds the supported amount");
            }

            return {
                productId: product._id,
                title: product.title,
                category: product.category,
                image: product.image || "",
                unitPrice: unitPriceCents / 100,
                quantity,
                lineTotal: lineTotalCents / 100,
            };
        });

        const subtotal = subtotalCents / 100;
        const order = await Order.create({
            customer: {
                name: customer.name.trim(),
                email,
            },
            shippingAddress: {
                street: address.street.trim(),
                city: address.city.trim(),
                postalCode: address.postalCode.trim(),
                country: address.country.trim(),
            },
            items: orderItems,
            subtotal,
            total: subtotal,
            currency: "USD",
            status: "pending",
            paymentStatus: "unpaid",
        });

        return Response.json(
            {
                success: true,
                order: {
                    id: String(order._id),
                    total: order.total,
                    currency: order.currency,
                },
            },
            { status: 201 },
        );
    } catch (error) {
        console.error("POST /api/orders error:", error);
        return errorResponse("Unable to place the order. Please try again.", 500);
    }
}
