
// ----------------------------------------------------------------------------
import { GoogleGenAI } from "@google/genai";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function POST(request) {
  try {
    const { query = "" } = await request.json();
    const trimmedQuery = String(query).trim();

    await connectDB();

    if (!trimmedQuery) {
      const allProducts = await Product.find({}).limit(50);
      return Response.json(allProducts);
    }

    const prompt = `
You are an e-commerce search assistant.
Available categories: "Footwear", "Clothing", "Electronics", "Home & Kitchen", "Accessories".

User search query: "${trimmedQuery}"

Return ONLY a valid JSON object (no markdown, no explanation) with:
- "categories": array of matching categories from the list above (empty if unsure)
- "keywords": array of 3 to 6 simple English keywords/synonyms related to the query (fix typos like "geans" -> "jeans", "denim", "cooking" -> "skillet", "cookware", "air fryer", "kitchen")
`;

    let keywords = [trimmedQuery];
    let categories = [];

    try {
      const aiRes = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
      });

      const rawText = (aiRes.text || "").replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(rawText);

      const allowedCategories = new Set([
        "Footwear",
        "Clothing",
        "Electronics",
        "Home & Kitchen",
        "Accessories",
      ]);

      if (Array.isArray(parsed.categories)) {
        categories = parsed.categories.filter((c) => allowedCategories.has(c));
      }
      if (Array.isArray(parsed.keywords) && parsed.keywords.length > 0) {
        keywords = parsed.keywords.map((k) => String(k).trim()).filter(Boolean);
      }
    } catch (aiErr) {
      console.error("Gemini search expansion fallback:", aiErr);
    }

    const orConditions = [];

    if (categories.length > 0) {
      orConditions.push({ category: { $in: categories } });
    }

    for (const kw of keywords) {
      const regex = { $regex: escapeRegex(kw), $options: "i" };
      orConditions.push({ title: regex }, { description: regex });
    }

    const products = await Product.find({
      $or: orConditions,
    }).limit(60);

    return Response.json(products);
  } catch (error) {
    console.error("Search route error:", error);
    return Response.json(
      { error: "Failed to search products" },
      { status: 500 }
    );
  }
}
