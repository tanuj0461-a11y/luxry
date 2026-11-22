import connectDB from "@/lib/db";
import Product from "@/models/Product";
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// async function generateVectorEmbedding(text) {
//     try {
//         const response = await openai.embeddings.create({
//             model: "text-embedding-3-small",
//             input: text
//         });
//         return response.data[0].embedding;
//     } catch (error) {
//         console.error("Error generating vector embedding:", error);
//         throw error;
//     }
// }

// 50 Base Product Archetypes with Verified, Fast-Loading Matching Images (Unsplash CDN)
const baseTemplates = [
    // ================= FOOTWEAR (10 Templates -> 100 Products) =================
    {
        baseTitle: "Sneakers",
        category: "Footwear",
        basePrice: 59.99,
        desc: "Comfortable everyday sneakers with breathable upper and cushioned sole.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Running Trainers",
        category: "Footwear",
        basePrice: 89.99,
        desc: "Lightweight performance running shoes engineered for long-distance comfort.",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Leather Formal Shoes",
        category: "Footwear",
        basePrice: 129.99,
        desc: "Handcrafted genuine leather formal shoes for office and evening wear.",
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Canvas Slip-On Shoes",
        category: "Footwear",
        basePrice: 39.99,
        desc: "Easy slip-on canvas shoes built for relaxed daily walking.",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "High-Top Basketball Shoes",
        category: "Footwear",
        basePrice: 115.00,
        desc: "Court-ready high-top sneakers with responsive cushioning and ankle lock.",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Waterproof Hiking Boots",
        category: "Footwear",
        basePrice: 149.99,
        desc: "Rugged trail boots with high-traction rubber outsole and ankle support.",
        image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Suede Loafers",
        category: "Footwear",
        basePrice: 84.99,
        desc: "Soft brushed suede loafers suitable for smart-casual outfits.",
        image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Chelsea Boots",
        category: "Footwear",
        basePrice: 139.99,
        desc: "Classic elastic-gusset ankle boots crafted from full-grain leather.",
        image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Summer Slides & Sandals",
        category: "Footwear",
        basePrice: 34.99,
        desc: "Contoured footbed sandals ideal for warm weather and poolside comfort.",
        image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "White Court Sneakers",
        category: "Footwear",
        basePrice: 74.99,
        desc: "Minimalist low-top white leather sneakers for versatile everyday styling.",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
    },

    // ================= CLOTHING (10 Templates -> 100 Products) =================
    {
        baseTitle: "Slim Fit Denim Jeans",
        category: "Clothing",
        basePrice: 79.99,
        desc: "Stretch cotton denim jeans tailored with a clean modern slim fit.",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Red Cotton Crewneck T-Shirt",
        category: "Clothing",
        basePrice: 29.99,
        desc: "100% combed organic red cotton t-shirt with a soft breathable finish.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Winter Wool Overcoat",
        category: "Clothing",
        basePrice: 189.99,
        desc: "Tailored heavyweight wool-blend coat built for cold winter days.",
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Fleece Pullover Hoodie",
        category: "Clothing",
        basePrice: 65.00,
        desc: "Heavyweight brushed fleece hoodie with kangaroo pocket and drawstring hood.",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Checked Flannel Shirt",
        category: "Clothing",
        basePrice: 49.99,
        desc: "Soft brushed cotton plaid flannel shirt for layering or solo wear.",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Lightweight Windbreaker Jacket",
        category: "Clothing",
        basePrice: 69.99,
        desc: "Water-resistant zip-up athletic jacket for outdoor training and running.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Tailored Chino Trousers",
        category: "Clothing",
        basePrice: 54.99,
        desc: "Wrinkle-resistant cotton twill chinos suitable for office and weekend wear.",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Vintage Trucker Denim Jacket",
        category: "Clothing",
        basePrice: 89.00,
        desc: "Classic button-front denim jacket with chest flap pockets.",
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Knitted Crewneck Sweater",
        category: "Clothing",
        basePrice: 64.99,
        desc: "Warm ribbed-knit pullover sweater made from soft cotton-merino yarn.",
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Oxford Button-Down Shirt",
        category: "Clothing",
        basePrice: 52.00,
        desc: "Crisp cotton Oxford dress shirt with button-down collar and tailored cut.",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80"
    },

    // ================= ELECTRONICS (10 Templates -> 100 Products) =================
    {
        baseTitle: "Wireless Noise-Cancelling Headphones",
        category: "Electronics",
        basePrice: 199.99,
        desc: "Over-ear Bluetooth headphones with active noise cancellation and 30-hour battery.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Smart Fitness Watch",
        category: "Electronics",
        basePrice: 129.99,
        desc: "AMOLED smartwatch with heart-rate, SpO2, GPS, and sleep tracking.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Portable Bluetooth Speaker",
        category: "Electronics",
        basePrice: 59.99,
        desc: "Waterproof 360-degree wireless speaker with deep bass and 12-hour playtime.",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "RGB Mechanical Gaming Keyboard",
        category: "Electronics",
        basePrice: 94.99,
        desc: "Tactile mechanical keyboard with customizable per-key RGB backlighting.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Ergonomic Wireless Mouse",
        category: "Electronics",
        basePrice: 39.99,
        desc: "High-DPI optical wireless mouse with silent clicks and contoured grip.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "4K Mirrorless Digital Camera",
        category: "Electronics",
        basePrice: 549.99,
        desc: "Compact interchangeable-lens camera for crisp 4K video and photography.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "20000mAh Fast Power Bank",
        category: "Electronics",
        basePrice: 45.99,
        desc: "USB-C PD fast-charging portable power bank for phones and tablets.",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "True Wireless Earbuds",
        category: "Electronics",
        basePrice: 79.99,
        desc: "In-ear Bluetooth 5.3 earbuds with wireless charging case and touch controls.",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Ultrabook Laptop 14-Inch",
        category: "Electronics",
        basePrice: 899.99,
        desc: "Aluminum-body thin and light laptop with backlit keyboard and all-day battery.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "27-Inch 4K IPS Monitor",
        category: "Electronics",
        basePrice: 329.99,
        desc: "Ultra-thin bezel 4K UHD desktop monitor with USB-C connectivity.",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
    },

    // ================= HOME & KITCHEN (10 Templates -> 100 Products) =================
    {
        baseTitle: "Automatic Drip Coffee Maker",
        category: "Home & Kitchen",
        basePrice: 79.99,
        desc: "Programmable 12-cup coffee machine with reusable filter and keep-warm plate.",
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Pre-Seasoned Cast Iron Skillet",
        category: "Home & Kitchen",
        basePrice: 39.99,
        desc: "Heavy-duty 12-inch cast iron frying pan for searing, baking, and stovetop cooking.",
        image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Ceramic Cookware Pot Set",
        category: "Home & Kitchen",
        basePrice: 159.99,
        desc: "Non-toxic ceramic non-stick pots and pans with tempered glass lids.",
        image: "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Digital Air Fryer 5L",
        category: "Home & Kitchen",
        basePrice: 99.99,
        desc: "Touchscreen hot-air fryer with 8 preset cooking modes and non-stick basket.",
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Insulated Stainless Water Bottle",
        category: "Home & Kitchen",
        basePrice: 25.00,
        desc: "Vacuum-insulated flask that keeps drinks cold for 24 hours or hot for 12 hours.",
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Orthopedic Memory Foam Pillow",
        category: "Home & Kitchen",
        basePrice: 45.00,
        desc: "Cooling gel-infused memory foam pillow with breathable bamboo cover.",
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Minimalist LED Desk Lamp",
        category: "Home & Kitchen",
        basePrice: 34.99,
        desc: "Dimmable eye-care architectural desk lamp with adjustable color temperature.",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Stainless Steel Electric Kettle",
        category: "Home & Kitchen",
        basePrice: 39.99,
        desc: "1.7L rapid-boil cordless electric kettle with auto shut-off protection.",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "High-Speed Countertop Blender",
        category: "Home & Kitchen",
        basePrice: 89.99,
        desc: "1000W smoothie and soup blender with hardened stainless steel blades.",
        image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Ceramic Pour-Over Coffee Set",
        category: "Home & Kitchen",
        basePrice: 32.99,
        desc: "Handcrafted ceramic dripper and server for specialty pour-over brewing.",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80"
    },

    // ================= ACCESSORIES (10 Templates -> 100 Products) =================
    {
        baseTitle: "Bifold Leather Wallet",
        category: "Accessories",
        basePrice: 34.99,
        desc: "RFID-blocking full-grain leather wallet with 8 card slots and bill divider.",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Polarized Aviator Sunglasses",
        category: "Accessories",
        basePrice: 49.99,
        desc: "UV400 polarized metal-frame aviator sunglasses with hard protective case.",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Waterproof Laptop Backpack",
        category: "Accessories",
        basePrice: 69.99,
        desc: "Anti-theft commuter backpack with padded 16-inch laptop sleeve and USB port.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Chronograph Stainless Watch",
        category: "Accessories",
        basePrice: 145.00,
        desc: "Water-resistant quartz chronograph wristwatch with sapphire-coated crystal.",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Ribbed Knit Winter Beanie",
        category: "Accessories",
        basePrice: 19.99,
        desc: "Soft stretch-knit cuff beanie for warmth during cold weather.",
        image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Woven Silk Necktie",
        category: "Accessories",
        basePrice: 29.99,
        desc: "100% pure mulberry silk tie tailored for formal and business attire.",
        image: "https://images.unsplash.com/photo-1589756823695-278bc923f962?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Classic Leather Dress Belt",
        category: "Accessories",
        basePrice: 39.99,
        desc: "Genuine leather belt with brushed nickel buckle for formal and casual wear.",
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Canvas Weekender Duffel Bag",
        category: "Accessories",
        basePrice: 79.99,
        desc: "Carry-on travel duffel bag with leather trim and detachable shoulder strap.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Cotton Baseball Cap",
        category: "Accessories",
        basePrice: 22.99,
        desc: "6-panel washed cotton twill dad cap with adjustable brass buckle strap.",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80"
    },
    {
        baseTitle: "Leather Crossbody Messenger Bag",
        category: "Accessories",
        basePrice: 94.99,
        desc: "Compact everyday shoulder bag with magnetic flap and organizer pockets.",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80"
    }
];

// 10 Edition/Variant Modifiers (50 Templates x 10 Variants = 500 Unique Products)
const variants = [
    { prefix: "Classic", priceOffset: 0, tag: "Standard Edition" },
    { prefix: "Pro", priceOffset: 15, tag: "Pro Series" },
    { prefix: "Essential", priceOffset: -5, tag: "Everyday Value" },
    { prefix: "Premium", priceOffset: 25, tag: "Luxury Craft" },
    { prefix: "Urban", priceOffset: 5, tag: "Street Style" },
    { prefix: "Sport", priceOffset: 10, tag: "Active Performance" },
    { prefix: "Elite", priceOffset: 30, tag: "Flagship Edition" },
    { prefix: "Lite", priceOffset: -8, tag: "Lightweight Design" },
    { prefix: "Signature", priceOffset: 20, tag: "Designer Collection" },
    { prefix: "Modern", priceOffset: 8, tag: "2026 Collection" }
];

export async function GET() {
    try {
        await connectDB();

        // Remove existing products before seeding
        await Product.deleteMany({});

        const products = [];

        for (const variant of variants) {
            for (const item of baseTemplates) {
                const finalPrice = Math.max(9.99, Number((item.basePrice + variant.priceOffset).toFixed(2)));

                products.push({
                    title: `${variant.prefix} ${item.baseTitle}`,
                    description: `${item.desc} (${variant.tag})`,
                    price: finalPrice,
                    category: item.category,
                    image: item.image
                });
            }
        }

        const result = await Product.insertMany(products);

        return Response.json({
            success: true,
            message: "Products seeded successfully",
            totalProducts: result.length,
            categories: 5
        });

    } catch (error) {
        console.error("Seeding Error:", error);

        return Response.json(
            {
                success: false,
                message: "Failed to seed products",
                error: error.message
            },
            { status: 500 }
        );
    }
}