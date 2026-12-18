// -------------------------------------------------------------------- 
import connectDB from "@/lib/db";
import Product from "@/models/Product";

function normalizeCategory(raw) {
    return String(raw || "")
        .trim()
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

const EXTRA_CATEGORIES = [
    "Books & Comics",
    "Stationery & Notebooks",
    "Toys & Games",
    "Board Games",
    "Baby Care",
    "Pet Supplies",
    "Gym & Fitness",
    "Yoga & Pilates",
    "Camping & Hiking",
    "Cycling Gear",
    "Musical Instruments",
    "Photography & Drones",
    "Gaming Accessories",
    "Smart Home",
    "Networking & Cables",
    "Office Furniture",
    "Mattresses & Bedding",
    "Curtains & Rugs",
    "Bathroom Essentials",
    "Cleaning Supplies",
    "Bakeware",
    "Tableware & Dining",
    "Storage & Organizers",
    "Garden & Outdoor",
    "Tools & Hardware",
    "Car Accessories",
    "Bike Accessories",
    "Luggage & Travel",
    "Watches & Wearables",
    "Jewelry & Fine",
    "Eyewear",
    "Footwear Care",
    "Winter Wear",
    "Ethnic Wear",
    "Sportswear",
    "Perfumes & Attar",
    "Hair Care",
    "Oral Care",
    "Health Supplements",
    "Coffee & Tea",
    "Snacks & Pantry",
    "Art Supplies",
    "Party Supplies",
    "Festive Decor",
    "Collectibles",
];

const CURATED_BASE_ITEMS = [
    { title: "Blue Sneakers", category: "Footwear", price: 59.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
    { title: "Running Pro Trainers", category: "Footwear", price: 89.99, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80" },
    { title: "Leather Formal Shoes", category: "Footwear", price: 129.99, image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=600&q=80" },
    { title: "Wireless Noise-Cancelling Headphones", category: "Electronics", price: 199.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" },
    { title: "Automatic Drip Coffee Maker", category: "Home & Kitchen", price: 79.99, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80" },
    { title: "Chronograph Stainless Watch", category: "Accessories", price: 145.0, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80" },
];

export async function GET() {
    try {
        await connectDB();

        const products = [];
        const seenImages = new Set();

        const addProduct = ({ title, description, price, category, image }) => {
            const cleanTitle = String(title || "").trim();
            const cleanCategory = normalizeCategory(category);
            const cleanImage = String(image || "").trim();
            if (!cleanTitle || !cleanCategory || !cleanImage) return;

            let uniqueImage = cleanImage;
            if (seenImages.has(uniqueImage)) {
                const sep = uniqueImage.includes("?") ? "&" : "?";
                uniqueImage = `${uniqueImage}${sep}seed=${products.length + 1}`;
            }
            seenImages.add(uniqueImage);

            products.push({
                title: cleanTitle,
                description: String(description || `${cleanCategory} essential for everyday use.`).trim(),
                price: Math.max(4.99, Number(price) || 29.99),
                category: cleanCategory,
                image: uniqueImage,
            });
        };

        // 1. DummyJSON (real catalog + categories)
        try {
            const djRes = await fetch("https://dummyjson.com/products?limit=0", {
                cache: "no-store",
            });
            if (djRes.ok) {
                const djData = await djRes.json();
                for (const item of djData.products || []) {
                    addProduct({
                        title: item.title,
                        description: item.description,
                        price: item.price,
                        category: item.category,
                        image: item.thumbnail || item.images?.[0],
                    });
                }
            }
        } catch (err) {
            console.warn("DummyJSON fetch skipped:", err.message);
        }

        // 2. FakeStore API (extra items)
        try {
            const fsRes = await fetch("https://fakestoreapi.com/products", {
                cache: "no-store",
            });
            if (fsRes.ok) {
                const fsData = await fsRes.json();
                for (const item of fsData || []) {
                    addProduct({
                        title: item.title,
                        description: item.description,
                        price: item.price,
                        category: item.category,
                        image: item.image,
                    });
                }
            }
        } catch (err) {
            console.warn("FakeStore fetch skipped:", err.message);
        }

        // 3. Curated items
        for (const item of CURATED_BASE_ITEMS) {
            addProduct({
                ...item,
                description: `Curated ${item.category.toLowerCase()} pick.`,
            });
        }

        // 4. Expand to ~50 distinct categories with unique seeded images
        const currentCategories = new Set(products.map((p) => p.category));
        let catIndex = 1;

        for (const rawCat of EXTRA_CATEGORIES) {
            if (currentCategories.size >= 50) break;
            const cat = normalizeCategory(rawCat);
            if (currentCategories.has(cat)) continue;

            currentCategories.add(cat);
            for (let i = 1; i <= 6; i++) {
                const slug = `${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${catIndex}-${i}`;
                addProduct({
                    title: `${cat} Pick ${i}`,
                    description: `Selected ${cat.toLowerCase()} product built for daily reliability and value.`,
                    price: Number((14.99 + catIndex * 4.25 + i * 7.5).toFixed(2)),
                    category: cat,
                    image: `https://picsum.photos/seed/${slug}/600/600`,
                });
            }
            catIndex++;
        }

        await Product.deleteMany({});
        const result = await Product.insertMany(products);
        const finalCategories = await Product.distinct("category");

        return Response.json({
            success: true,
            message: "Products seeded successfully",
            totalProducts: result.length,
            totalCategories: finalCategories.length,
            categories: finalCategories.sort(),
        });
    } catch (error) {
        console.error("Seeding Error:", error);

        return Response.json(
            {
                success: false,
                message: "Failed to seed products",
                error: error.message,
            },
            { status: 500 }
        );
    }
}
