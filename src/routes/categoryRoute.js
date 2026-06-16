import express from "express";
import db from "../db.js";

const route = express.Router();

// READ CATEGORY
route.get("/", (req, res) => {
  const getCategories = db.prepare("SELECT * FROM productCategory");
  const categories = getCategories.all();

  res.status(201).json(categories);
});

// READ CATEGORY based on ID
route.get("/:id", (req, res) => {
  const {id} = req.params; 

  const getCategory = db.prepare(`SELECT * FROM productCategory WHERE id = ?`)
  const category = getCategory.get(id)

  res.status(201).json(category)
})

// CREATE CATEGORY
route.post("/", (req, res) => {
  const { categoryImage, categoryName } = req.body;
  const insertCategory = db.prepare(
    `INSERT INTO productCategory(categoryImage, categoryName) VALUES(?, ?)`,
  );
  insertCategory.run(categoryImage, categoryName);

  res.status(201).json({ message: "Category added successfully!" });
});

// UPDATE CATEGORY
route.put("/:id", (req, res) => {
  const { id } = req.params;

  const { categoryImage, categoryName } = req.body;

  const updateCategory = db.prepare(`UPDATE productCategory SET categoryImage = ?, categoryName = ? WHERE id = ?`)

  updateCategory.run(categoryImage, categoryName, id);

  res.status(201).json({message: "Kategori berhasil diubah"});
});

// DELETE CATEGORY
route.delete("/:id", (req, res) => {
  const {id} = req.params;

  const deleteCategory = db.prepare(`DELETE FROM productCategory WHERE id = ?`);
  deleteCategory.run(id);

  res.status(201).json({message: "Kategori produk berhasil terhapus"})
});

export default route;
