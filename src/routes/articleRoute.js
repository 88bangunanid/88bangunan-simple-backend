import express from "express";
import db from "../db.js";

const route = express.Router();

// READ ARTICLE
route.get("/", (req, res) => {
    const getArticles = db.prepare("SELECT * FROM articles");
    const articles = getArticles.all();

    res.status(201).send(articles)
})

// READ ARTICLE based on ID

route.get("/:id", (req, res) => {
    const {id} = req.params;

    const getArticle = db.prepare("SELECT * FROM articles WHERE id = ?");
    const article = getArticle.get(id)

    res.status(201).send(article)
})

// CREATE ARTICLE 
route.post("/", (req,res) => {
    const {articleImage, articleTitle, articleContent} = req.body

    try {
        const insertArticle = db.prepare(`INSERT INTO articles(articleImage, articleTitle, articleContent) VALUES(?, ?, ?)`)
        insertArticle.run(articleImage, articleTitle, articleContent)
    }
    catch (err) {
        console.log("Error message ", err)
    }

    res.status(201).send({message: "artikel berhasil ditambahkan"})
})

// UPDATE ARTICLE 
route.put("/:id", (req, res) => {
    const {id} = req.params;
    
    const {articleImage, articleTitle, articleContent} = req.body;

    const updateArticle = db.prepare("UPDATE articles SET articleImage = ?, articleTitle = ?, articleContent = ? WHERE id = ?")

    updateArticle.run(articleImage, articleTitle, articleContent, id)
    res.status(201).send({message: "artikel berhasil diubah"})
})

// DELETE ARTICLE
route.delete("/:id", (req, res) => {
    const {id} = req.params
    
    const deleteArticle = db.prepare("DELETE FROM articles WHERE id = ?");
    deleteArticle.run(id)

    res.status(201).send({message: "Artikel berhasil dihapus"})
})

export default route;