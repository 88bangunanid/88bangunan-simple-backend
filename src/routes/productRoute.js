import express from "express";
import db from "../db.js";

const route = express.Router()

// READ PRODUCT 
route.get("/", (req, res) => {
    const getProducts = db.prepare(`SELECT * FROM products`);
    const products = getProducts.all();

    res.status(201).json(products)
})

// READ PRODUCT based on ID 
route.get("/:id", (req, res) => {
    const {id} = req.params;

    const getProduct = db.prepare(`SELECT * FROM products WHERE id = ?`);
    const product = getProduct.get(id);

    res.status(201).json(product);
})

// READ PRODUCT except on ID in QueryParams
route.get("/exceptedProducts/:id", (req, res) => {
    const {id} = req.params; 

    const getProducts = db.prepare(`SELECT * FROM products WHERE id <> ?`);
    const products = getProducts.all(id)

    res.status(201).json(products)
})  

// READ PRODUCT based on Category ID
route.get("/productByCategory/:idCategory", (req, res) => {
    const {idCategory} = req.params;

    const getProducts = db.prepare(`SELECT * FROM products WHERE category_id = ?`);
    const results = getProducts.all(idCategory)

    res.status(201).json(results)
})


export default route;