import mongoose from "mongoose";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

export async function GET(_request, { params }) {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return Response.json(
            { success: false, message: "Invalid product ID" },
            { status: 400 },
        );
    }

    try {
        await connectDB();
        const product = await Product.findById(id).lean();

        if (!product) {
            return Response.json(
                { success: false, message: "Product not found" },
                { status: 404 },
            );
        }

        return Response.json({ success: true, product });
    } catch (error) {
        console.error(`GET /api/products/${id} error:`, error);

        return Response.json(
            { success: false, message: "Failed to fetch product" },
            { status: 500 },
        );
    }
}
