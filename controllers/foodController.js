import { validate as isUUID } from "uuid";

import Food from "../models/foodModel.js";

const checkUUID = (id) => {
    if (!isUUID(id)) {
        const err = new Error("ID formati noto‘g‘ri (uuid)");
        err.statusCode = 400;
        throw err;
    }
};


export const createFood = async (req, res, next) => {
    try {
        if (req.body.rating > 5) {
            return res.status(400).json({ message: "Rating 5 dan oshmasin" });
        }

        const food = await Food.create(req.body);

        res.status(201).json({
            status: "success",
            data: food
        });
    } catch (err) {
        next(err);
    }
};


export const getFoods = async (req, res, next) => {
    try {
        const { category, sort, isAvailable } = req.query;

        let filter = {};
        if (category) filter.category = category;
        if (isAvailable) filter.isAvailable = isAvailable === "true";

        let query = Food.find(filter);

        if (sort) {
            query = query.sort(sort);
        }

        const foods = await query;

        res.status(200).json({
            status: "success",
            results: foods.length,
            data: foods
        });
    } catch (err) {
        next(err);
    }
};

export const getFoodById = async (req, res, next) => {
    try {
        checkUUID(req.params.id);

        const food = await Food.findById(req.params.id);

        if (!food) {
            return res.status(404).json({ message: "Taom topilmadi" });
        }

        res.status(200).json({
            status: "success",
            data: food
        });
    } catch (err) {
        next(err);
    }
};


export const updateFood = async (req, res, next) => {
    try {
        checkUUID(req.params.id);

        if (req.body.rating > 5) {
            return res.status(400).json({ message: "Rating 5 dan oshmasin" });
        }

        const food = await Food.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!food) {
            return res.status(404).json({ message: "Taom topilmadi" });
        }

        res.status(200).json({
            status: "success",
            data: food
        });
    } catch (err) {
        next(err);
    }
};


export const deleteFood = async (req, res, next) => {
    try {
        checkUUID(req.params.id);

        const food = await Food.findByIdAndDelete(req.params.id);

        if (!food) {
            return res.status(404).json({ message: "Taom topilmadi" });
        }

        res.status(200).json({
            status: "success",
            message: "Taom o‘chirildi"
        });
    } catch (err) {
        next(err);
    }
};


export const toggleAvailable = async (req, res, next) => {
    try {
        checkUUID(req.params.id);

        const { isAvailable } = req.body;

        const food = await Food.findByIdAndUpdate(
            req.params.id,
            { isAvailable },
            { new: true }
        );

        if (!food) {
            return res.status(404).json({ message: "Taom topilmadi" });
        }

        res.status(200).json({
            status: "success",
            data: food
        });
    } catch (err) {
        next(err);
    }
};


export const getStats = async (req, res, next) => {
    try {
        const stats = await Food.aggregate([
            {
                $group: {
                    _id: null,
                    jami_taomlar: { $sum: 1 },
                    ortacha_narx: { $avg: "$price" },
                    ortacha_rating: { $avg: "$rating" },
                    eng_qimmat: { $max: "$price" },
                    eng_arzon: { $min: "$price" }
                }
            }
        ]);

        res.status(200).json({
            status: "success",
            data: stats[0] || {}
        });
    } catch (err) {
        next(err);
    }
};