
import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import authRoute from "./routes/authRoute.js";
import adminRoute from "./routes/adminRoute.js";
import categoryRoute from "./routes/categoryRoute.js";
import articleRoute from "./routes/articleRoute.js";
import brandRoute from "./routes/brandRoute.js";
import authMiddleware from "./middleware/authMiddleware.js";

import guestCategoryRoute from "./routes/guestCategory.js";
import productRoute from "./routes/productRoute.js";
import guestArticleRoute from "./routes/guestArticle.js";
import guestBrandRoute from "./routes/guestBrandRoute.js";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.json());

// Tells express to serve all file from public folder as a static file. All CSS file resolved within public directory. Path.join digunakan untuk mendukung / menyesuaikan teknik penulisan path yang aman lintas os
app.use(express.static(path.join(__dirname, "../public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.get("/guest", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/guest.html"));
})

app.get("/guest/product", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/product.html"));
})

app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/admin.html"));
})

app.get("/admin/addProduct", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/addProduct.html"))
})

app.get("/admin/addCategory", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/addCategory.html"))
})

app.get("/admin/editCategory", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/editCategory.html"))
})

app.get("/admin/editProduct", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/editProduct.html"))
})

app.get("/admin/addArticle", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/addArticle.html"))
})

app.get("/admin/updateArticle", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/updateArticle.html"))
})

app.get("/admin/addBrand", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/addBrand.html"))
})

app.get("/admin/updateBrand", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/updateBrand.html"))
})

app.get("/guest/blog", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/blog.html"))
})

app.get("/guest/about", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/about.html"));
})

app.use("/auth", authRoute);
app.use("/api/product", authMiddleware, adminRoute);
app.use("/api/category", authMiddleware, categoryRoute);
app.use("/api/article", authMiddleware, articleRoute);
app.use("/api/brands", authMiddleware, brandRoute);

app.use("/category", guestCategoryRoute)
app.use("/product", productRoute)
app.use("/article", guestArticleRoute)
app.use("/brands", guestBrandRoute)

app.listen(PORT, () => console.log(`Server has started running on ${PORT}`));
