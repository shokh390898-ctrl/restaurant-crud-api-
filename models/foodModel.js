import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const allowedCategories = [
    "Asosiy taomlar",
    "Salatlar",
    "Ichimliklar",
    "Shirinliklar"
];

const foodSchema = new mongoose.Schema(
    {
        _id: {
            type: String,
            default: uuidv4
        },
        name: {
            type: String,
            required: [true, "Name majburiy"],
            minlength: [2, "Name kamida 2 harf"],
            maxlength: [50, "Name max 50 harf"],
            trim: true
        },
        price: {
            type: Number,
            required: [true, "Price majburiy"],
            min: [1, "Price 0 dan katta bo‘lishi kerak"]
        },
        category: {
            type: String,
            enum: {
                values: allowedCategories,
                message: "Noto‘g‘ri kategoriya"
            },
            required: true
        },
        isAvailable: {
            type: Boolean,
            default: true
        },
        rating: {
            type: Number,
            min: [1, "Rating 1 dan kichik bo‘lmasin"],
            max: [5, "Rating 5 dan katta bo‘lmasin"],
            default: 4
        }
    },
    { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model("Food", foodSchema);