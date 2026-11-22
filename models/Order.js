import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
    {
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        title: { type: String, required: true, trim: true },
        category: { type: String, required: true, trim: true },
        image: { type: String, default: "" },
        unitPrice: { type: Number, required: true, min: 0 },
        quantity: { type: Number, required: true, min: 1, max: 1000 },
        lineTotal: { type: Number, required: true, min: 0 },
    },
    { _id: false },
);

const orderSchema = new mongoose.Schema(
    {
        customer: {
            name: { type: String, required: true, trim: true, maxlength: 120 },
            email: {
                type: String,
                required: true,
                trim: true,
                lowercase: true,
                maxlength: 254,
                match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            },
        },
        shippingAddress: {
            street: { type: String, required: true, trim: true, maxlength: 200 },
            city: { type: String, required: true, trim: true, maxlength: 120 },
            postalCode: { type: String, required: true, trim: true, maxlength: 32 },
            country: { type: String, required: true, trim: true, maxlength: 100 },
        },
        items: {
            type: [orderItemSchema],
            required: true,
            validate: {
                validator: (items) => items.length > 0 && items.length <= 50,
                message: "An order must contain between 1 and 50 line items.",
            },
        },
        subtotal: { type: Number, required: true, min: 0 },
        total: { type: Number, required: true, min: 0 },
        currency: { type: String, enum: ["USD"], default: "USD" },
        status: {
            type: String,
            enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
            default: "pending",
        },
        paymentStatus: {
            type: String,
            enum: ["unpaid", "paid", "refunded"],
            default: "unpaid",
        },
    },
    { timestamps: true },
);

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

export default Order;
