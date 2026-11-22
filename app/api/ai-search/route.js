import OpenAI from "openai";
import coonectDB from "@/utils/db";
import Product from "@/models/Product";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function post(request){
    const { query } = await request.json();
    await connectDB();
    const products = await Product.find({
        title: { $regex: query, $options: "i" }
});
    return response.json(products);

}