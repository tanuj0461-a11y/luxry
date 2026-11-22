
import connectDB from "@/lib/db";
import Product from "@/models/Product";

export async function GET() {
    try {
        // Connect to MongoDB
        await connectDB();

        // Fetch all products from the database
        const products = await Product.find().lean();

        // Return products as JSON
        return Response.json({
            success: true,
            totalProducts: products.length,
            products
        });

    } catch (error) {
        console.error("GET /api/products error:", error);

        // Return error response
        return Response.json(
            {
                success: false,
                message: "Failed to fetch products",
                error: error.message
            },
            { status: 500 }
        );
    }
}
