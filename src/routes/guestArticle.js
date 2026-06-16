import express from "express";
import db from "../db.js";

const route = express.Router();

// READ Articles
route.get("/", (req, res) => {
    const getArticles = db.prepare("SELECT * FROM articles")
    const articles = getArticles.all();
    
    res.status(201).send(articles)
})

// READ Article based on ID
route.get("/:id", (req, res) => {
    const {id} = req.params;

    const getArticle = db.prepare("SELECT * FROM articles WHERE id = ?");
    const article = getArticle.get(id)

    res.status(201).send(article)
})

export default route;