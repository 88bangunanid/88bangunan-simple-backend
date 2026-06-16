import express from "express";
import db from "../db.js";
const route = express.Router();

route.get("/", (req, res) => {
    const getBrands = db.prepare(`SELECT * FROM brands`);
    const brands = getBrands.all();

    res.status(201).send(brands)
})

export default route;