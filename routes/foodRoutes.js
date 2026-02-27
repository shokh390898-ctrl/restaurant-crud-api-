import express from "express";

import {
    createFood,
    getFoods,
    getFoodById,
    updateFood,
    deleteFood,
    toggleAvailable,
    getStats
} from "../controllers/foodController.js";

const router = express.Router();

router.route("/")
    .post(createFood)
    .get(getFoods);

router.get("/stats", getStats);

router.route("/:id")
    .get(getFoodById)
    .put(updateFood)
    .delete(deleteFood);

router.patch("/:id/available", toggleAvailable);

export default router;