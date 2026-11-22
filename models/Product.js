// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//     title:String,
//     description:String,
//     price:Number,
//     category:String,
//     image:String,
// });

// export default mongoose.models || mongoose.model("Product", productSchema);



import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    embedding: { type: [Number], default: [] }, // Store the embedding vector as an array of numbers
}, { timestamps: true });

// This prevents Mongoose from recompiling the model during Next.js hot reloads
const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;