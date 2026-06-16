import express from "express";
import db from "../db.js";

const route = express.Router()

// READ PRODUCT
route.get("/", (req, res) => {
    const getProducts = db.prepare(`SELECT * FROM products`)
    const products = getProducts.all()
    res.status(201).json(products)
})

// READ PRODUCT based on ID
route.get("/:id", (req, res) => {
    const {id} = req.params;
    
    const getProduct = db.prepare(`SELECT * FROM products WHERE id = ?`)
    const product = getProduct.get(id)

    const getCategory = db.prepare(`SELECT * FROM productCategory WHERE id = ?`);
    const category = getCategory.get(product.category_id);

    res.status(201).json(product)
})

// CREATE PRODUCT
route.post("/", (req, res) => {
    const {categoryName, brandName, productImage, productName, productPrice, productDescription, stock} = req.body

   const getCategory = db.prepare(`SELECT * FROM productCategory WHERE categoryName = ?`)
   const category = getCategory.get(categoryName)

   const getBrand = db.prepare("SELECT * FROM brands WHERE brandName = ?");
   const brand = getBrand.get(brandName)

    const insertProduct = db.prepare(`INSERT INTO products(category_id, brand_id, productImage, productName, productPrice, productDescription, stock) VALUES(?, ?, ?, ?, ?, ?, ?)`)
    insertProduct.run(category.id, brand.id, productImage, productName, productPrice, productDescription, stock);

    res.status(201).json({message: "Product added successfully"})
})


// UPDATE PRODUCT
route.put("/:id", (req, res) => {
    const {categoryName, productImage, productName, productPrice, productDescription, stock} = req.body
    const {id} = req.params;

    const getCategory = db.prepare(`SELECT * FROM productCategory WHERE categoryName = ?`);
    const category = getCategory.get(categoryName);

    const updateProduct = db.prepare(`UPDATE products SET category_id = ?, productImage = ?, productName = ?, productPrice = ?, productDescription = ?, stock = ? WHERE id =?`);
    updateProduct.run(category.id, productImage, productName, productPrice, productDescription, stock, id)

    res.status(201).json({message: "Produk berhasil diubah"})
})

// DELETE PRODUCT
route.delete("/:id", (req, res) => {
    const {id} = req.params;

    const deleteProduct = db.prepare(`DELETE FROM products WHERE id=?`);

    deleteProduct.run(id)

    res.status(201).json({message: "Produk berhasil dihapus"})
})

export default route;

