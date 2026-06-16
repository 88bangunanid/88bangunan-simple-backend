import express from "express";
import db from "../db.js";

const route = express.Router();
// READ CATEGORY 
route.get("/", (req, res) => {
    const getCategories = db.prepare(`SELECT * FROM productCategory`);
    const categories = getCategories.all();

    res.status(201).json(categories)
})

export default route;