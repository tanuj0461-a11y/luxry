
import connectDB from "@/lib/db";
import Product from "@/models/Product";

export async function GET() {
    try {
        await connectDB();

        // Remove existing products before seeding
        await Product.deleteMany({});

        const products = [
            // FOOTWEAR (8 Products)
            {
                title: "Blue Sneakers",
                description: "Stylish blue sneakers for everyday casual wear.",
                price: 59.99,
                category: "Footwear",
                image: "https://picsum.photos/seed/bluesneakers/500/300"
            },
            {
                title: "Running Pro Trainers",
                description: "Comfortable running shoes with advanced cushioning.",
                price: 89.99,
                category: "Footwear",
                image: "https://picsum.photos/seed/runningpro/500/300"
            },
            {
                title: "Leather Formal Shoes",
                description: "Premium leather shoes for office and formal occasions.",
                price: 129.99,
                category: "Footwear",
                image: "https://picsum.photos/seed/formalshoes/500/300"
            },
            {
                title: "Canvas Slip-Ons",
                description: "Lightweight slip-on shoes for comfortable daily use.",
                price: 39.99,
                category: "Footwear",
                image: "https://picsum.photos/seed/canvasslipons/500/300"
            },
            {
                title: "Basketball Shoes",
                description: "High-performance basketball shoes with ankle support.",
                price: 115.00,
                category: "Footwear",
                image: "https://picsum.photos/seed/basketballshoes/500/300"
            },
            {
                title: "Hiking Boots",
                description: "Durable waterproof boots for outdoor adventures.",
                price: 149.99,
                category: "Footwear",
                image: "https://picsum.photos/seed/hikingboots/500/300"
            },
            {
                title: "Comfort Slippers",
                description: "Soft and cozy slippers for indoor comfort.",
                price: 24.99,
                category: "Footwear",
                image: "https://picsum.photos/seed/slippers/500/300"
            },
            {
                title: "Sports Sandals",
                description: "Breathable sandals designed for outdoor activities.",
                price: 45.00,
                category: "Footwear",
                image: "https://picsum.photos/seed/sportssandals/500/300"
            },

            // CLOTHING (8 Products)
            {
                title: "Black Slim Fit Jeans",
                description: "Modern slim-fit black denim jeans.",
                price: 79.99,
                category: "Clothing",
                image: "https://picsum.photos/seed/blackjeans/500/300"
            },
            {
                title: "Cotton Red T-Shirt",
                description: "Soft cotton t-shirt for everyday casual styling.",
                price: 29.99,
                category: "Clothing",
                image: "https://picsum.photos/seed/redtshirt/500/300"
            },
            {
                title: "Winter Wool Coat",
                description: "Warm wool-blend coat for cold weather.",
                price: 189.99,
                category: "Clothing",
                image: "https://picsum.photos/seed/woolcoat/500/300"
            },
            {
                title: "Graphic Hoodie",
                description: "Trendy fleece hoodie with modern graphic prints.",
                price: 65.00,
                category: "Clothing",
                image: "https://picsum.photos/seed/graphichoodie/500/300"
            },
            {
                title: "Casual Flannel Shirt",
                description: "Comfortable checked shirt made for casual outfits.",
                price: 49.99,
                category: "Clothing",
                image: "https://picsum.photos/seed/flannelshirt/500/300"
            },
            {
                title: "Sports Zip Jacket",
                description: "Lightweight athletic jacket for workouts and running.",
                price: 55.00,
                category: "Clothing",
                image: "https://picsum.photos/seed/sportsjacket/500/300"
            },
            {
                title: "Classic Chino Pants",
                description: "Versatile trousers for office and casual wear.",
                price: 54.99,
                category: "Clothing",
                image: "https://picsum.photos/seed/chinopants/500/300"
            },
            {
                title: "Denim Jacket",
                description: "Classic denim jacket with a vintage finish.",
                price: 89.00,
                category: "Clothing",
                image: "https://picsum.photos/seed/denimjacket/500/300"
            },

            // ELECTRONICS (8 Products)
            {
                title: "Wireless Headphones",
                description: "Bluetooth headphones with noise cancellation and deep bass.",
                price: 199.99,
                category: "Electronics",
                image: "https://picsum.photos/seed/headphones/500/300"
            },
            {
                title: "Smart Fitness Watch",
                description: "Smartwatch with fitness, sleep and heart-rate tracking.",
                price: 129.99,
                category: "Electronics",
                image: "https://picsum.photos/seed/fitnesswatch/500/300"
            },
            {
                title: "Bluetooth Speaker",
                description: "Portable wireless speaker with powerful sound.",
                price: 49.99,
                category: "Electronics",
                image: "https://picsum.photos/seed/bluetoothspeaker/500/300"
            },
            {
                title: "Gaming Mechanical Keyboard",
                description: "RGB mechanical keyboard with responsive switches.",
                price: 89.99,
                category: "Electronics",
                image: "https://picsum.photos/seed/gamingkeyboard/500/300"
            },
            {
                title: "Wireless Mouse",
                description: "Ergonomic wireless mouse with precision tracking.",
                price: 35.00,
                category: "Electronics",
                image: "https://picsum.photos/seed/wirelessmouse/500/300"
            },
            {
                title: "4K Action Camera",
                description: "Compact action camera for adventure photography.",
                price: 249.99,
                category: "Electronics",
                image: "https://picsum.photos/seed/actioncamera/500/300"
            },
            {
                title: "Fast Charging Power Bank",
                description: "High-capacity power bank with fast charging support.",
                price: 45.99,
                category: "Electronics",
                image: "https://picsum.photos/seed/powerbank/500/300"
            },
            {
                title: "Wireless Earbuds",
                description: "Compact Bluetooth earbuds with touch controls.",
                price: 79.99,
                category: "Electronics",
                image: "https://picsum.photos/seed/wirelessearbuds/500/300"
            },

            // HOME & KITCHEN (8 Products)
            {
                title: "Coffee Maker",
                description: "Automatic coffee machine for fresh morning coffee.",
                price: 79.99,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/coffeemaker/500/300"
            },
            {
                title: "Cast Iron Frying Pan",
                description: "Durable cast iron pan for everyday cooking.",
                price: 39.99,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/fryingpan/500/300"
            },
            {
                title: "Non-Stick Cookware Set",
                description: "Complete cookware set with non-stick coating.",
                price: 159.99,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/cookwareset/500/300"
            },
            {
                title: "Electric Air Fryer",
                description: "Modern air fryer for convenient low-oil cooking.",
                price: 99.99,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/airfryer/500/300"
            },
            {
                title: "Insulated Water Bottle",
                description: "Stainless steel bottle with double-wall insulation.",
                price: 25.00,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/insulatedbottle/500/300"
            },
            {
                title: "Memory Foam Pillow",
                description: "Ergonomic pillow designed for comfortable sleep.",
                price: 45.00,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/memorypillow/500/300"
            },
            {
                title: "LED Desk Lamp",
                description: "Adjustable LED lamp with multiple brightness settings.",
                price: 32.99,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/desklamp/500/300"
            },
            {
                title: "Electric Kettle",
                description: "Fast-boiling stainless steel electric kettle.",
                price: 39.99,
                category: "Home & Kitchen",
                image: "https://picsum.photos/seed/electrickettle/500/300"
            },

            // ACCESSORIES (8 Products)
            {
                title: "Leather Wallet",
                description: "Premium slim wallet with multiple card compartments.",
                price: 34.99,
                category: "Accessories",
                image: "https://picsum.photos/seed/leatherwallet/500/300"
            },
            {
                title: "Aviator Sunglasses",
                description: "Classic polarized sunglasses with UV protection.",
                price: 45.00,
                category: "Accessories",
                image: "https://picsum.photos/seed/aviatorsunglasses/500/300"
            },
            {
                title: "Travel Backpack",
                description: "Spacious backpack with a padded laptop compartment.",
                price: 69.99,
                category: "Accessories",
                image: "https://picsum.photos/seed/travelbackpack/500/300"
            },
            {
                title: "Chronograph Wristwatch",
                description: "Elegant analog watch with a stainless steel strap.",
                price: 145.00,
                category: "Accessories",
                image: "https://picsum.photos/seed/chronographwatch/500/300"
            },
            {
                title: "Winter Beanie",
                description: "Soft knitted beanie for cold winter days.",
                price: 19.99,
                category: "Accessories",
                image: "https://picsum.photos/seed/winterbeanie/500/300"
            },
            {
                title: "Silk Neck Tie",
                description: "Elegant silk tie for business and formal occasions.",
                price: 29.99,
                category: "Accessories",
                image: "https://picsum.photos/seed/silktie/500/300"
            },
            {
                title: "Leather Belt",
                description: "Classic adjustable leather belt for everyday use.",
                price: 39.99,
                category: "Accessories",
                image: "https://picsum.photos/seed/leatherbelt/500/300"
            },
            {
                title: "Premium Wrist Band",
                description: "Stylish adjustable wrist band for everyday outfits.",
                price: 14.99,
                category: "Accessories",
                image: "https://picsum.photos/seed/wristband/500/300"
            }
        ];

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
