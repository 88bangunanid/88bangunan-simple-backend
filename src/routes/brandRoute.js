import express from "express";
import db from "../db.js";

const route = express.Router()

route.get("/", (req, res) => {
    const getBrands = db.prepare(`SELECT * FROM brands`);
    const brands = getBrands.all();

    res.status(201).send(brands)
})

// READ Brand based on ID
route.get("/:id", (req, res) => {
    const {id} = req.params;

    const getBrand = db.prepare(`SELECT * FROM brands WHERE id = ?`);
    const brand = getBrand.get(id)

    res.status(201).send(brand)
})

route.post("/", (req, res) => {
    const {brandImage, brandName} = req.body

    const insertBrand = db.prepare(`INSERT INTO brands(brandImage, brandName) VALUES(?, ?)`);
    insertBrand.run(brandImage, brandName)

    res.status(201).json({message: "Brand baru berhasil ditambahkan"})
})

route.put("/:id", (req, res) => {
    const {id} = req.params;
    const {brandImage, brandName} = req.body 

    const updateBrand = db.prepare(`UPDATE brands SET brandImage = ?, brandName = ? WHERE id = ?`);
    updateBrand.run(brandImage, brandName, id)

    res.status(201).json({message: "Brand berhasil diubah"})
})

route.delete("/:id", (req, res) => {
    const {id} = req.params
    
    const deleteBrand = db.prepare(`DELETE FROM brands WHERE id = ?`);
    deleteBrand.run(id)

    res.status(201).json({message: "Brand berhasil dihapus"})
})

export default route;