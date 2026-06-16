import express from "express";
import db from "../db.js";
import bcrypt, { hashSync } from "bcrypt";
import jwt from "jsonwebtoken";

const route = express.Router();

route.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (
    !email.split("").includes("@") ||
    email.startsWith("@") ||
    email.startsWith(".") ||
    email.endsWith("@") ||
    email.endsWith(".")
  ) {
    return res.status(401).json({ message: "Invalid email format" });
  }

  let hasUpper = false;
  let hasLower = false;
  let hasNumber = false;

  for (let i = 0; i < password.length; i++) {
    const eachCharCode = password.charCodeAt(i);

    if (eachCharCode > 97 && eachCharCode < 120) {
      hasLower = true;
    }
    if (eachCharCode > 65 && eachCharCode < 90) {
      hasUpper = true;
    }
    if (eachCharCode > 48 && eachCharCode < 57) {
      hasNumber = true;
    }

    if (hasUpper && hasLower && hasNumber) break;
  }

  if (!hasUpper || !hasLower || !hasNumber) {
    return res.status(401).json({
      message:
        "Invalid password, password must at least contains one uppercase, lowercase, and number",
    });
  }

  const hashedPassword = hashSync(password, 8);

  try {
    const insertUser = db.prepare(
      `INSERT INTO users(email, password, role) VALUES(?, ?, ?)`,
    );
    const result = insertUser.run(email, hashedPassword, "Admin");

    let categoryImage =
      "https://down-id.img.susercontent.com/file/id-11134207-7rbk5-maeyi7n5bjmsed.webp";
    let defaultCategory = 'Pintu Kamar Mandi'

    let articleImage =
      "https://cdn.getswift.asia/unsafe/400x0/filters:format(webp):quality(80)/https://web.mitra10.com/media/Selangkah/4_Rekomendasi_Toren_Air_Anti_Lumut_Terbaik.jpg";
    let articleTitle = "3 Rekomendasi Toren Air Anti Lumut Terbaik"
    let articleContent = `
    1. Tangki Total Drain (TD) cocok untuk Anda yang mengutamakan kemudahan perawatan. Tangki ini memiliki Desain cembung dengan lubang drain di bagian bawah, sehingga air dan endapan kotoran terkuras tanpa tersisa
    
    2. Tangki General (TB) adalah penampungan air serbaguna dengan desain bundar klasik, yang ideal untuk berbagai kebutuhan. Tangki air ini menawarkan kapasitas 300-30.000 liter, fleksibel untuk rumah tangga maupun industri. 13 pilihan warna menarik, mudah disesuaikan dengan konsep hunian

    3. Tangki TA (TA) dirancang untuk rumah dengan ruang terbatas atau akses pemasangan sempit. Dengan desain ramping vertikal dan diameter kecil (58-83 cm), toren air ramping Penguin ini hemat ruang dan mudah dipasang di sudut-sudut rumah
    `;

    const insertCategory = db.prepare(`INSERT INTO productCategory(categoryImage, categoryName) VALUES(?, ?)`);
    const resultCategory = insertCategory.run(categoryImage, defaultCategory)

    const insertArticle = db.prepare(`INSERT INTO articles(articleImage, articleTitle, articleContent) VALUES(?, ?, ?)`);
    insertArticle.run(articleImage, articleTitle, articleContent);

    const insertProduct = db.prepare(`INSERT INTO products(category_id, productImage, productName, productPrice, productDescription, stock) VALUES(?, ?, ?, ?, ?, ?)`)
    insertProduct.run(
      resultCategory.lastInsertRowid,
      "https://down-id.img.susercontent.com/file/id-11134207-7rbk5-maeyi7n5bjmsed.webp",
      "Monaco Pintu PVC Kaca Samping Full Set",
      250000,
      `Pintu Monaco merupakan Pintu UPVC dengan material berkualitas, tahan lama (cocok digunakan untuk jangka panjang), anti karat, anti rayap, tahan air, serta memiliki beragam motif. Dirancang dengan desain ergonomis, menjadikan pintu ini dapat digunakan segala jenis pintu kamar mandi Anda dan memiliki harga yang terjangkau !

      Kelengkapan Pintu:
      - 1 Unit Kusen dan Daun Pintu
      - 1 Psg Engsel Stainless
      - 1 Unit Handle l (Terpasang)
      - 1 Set Fischer dan Skrup untuk pasang kusen
      - 1 Set Handle Plastik

      Spesifikasi:
      - Merk: Monaco
      - Bahan: PVC
      - Ukuran (Daun Pintu + Kusen): 195 x 70 Cm
      - Ukuran (Daun Pintu): 60x190x4cm
      - Tebal Kusen Pintu: 8 Cm
      - Tebal Daun Pintu: 4 Cm
      - Bukaan: Kiri / Kanan (Tersedia di pilihan variasi "Bukaan", pilih sesuai keinginan / kebutuhan Anda)

      Keunggulan:
      - Anti rayap
      - Anti karat
      - Perawatan mudah
      - Tahan air`,
      30,
    );

    const token = jwt.sign(
      { id: result.lastInsertRowid },
      process.env.JWT_SECRET,
      { expiresIn: "24h" },
    );
    res.json({ token });
  } catch (err) {
    console.log(err.message);
    res.sendStatus(503);
  }
});


route.post("/login", (req, res) => {
  const { email, password } = req.body;

  try {
    const checkEmail = db.prepare("SELECT * FROM users WHERE email = ?");
    const user = checkEmail.get(email);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const passwordIsValid = bcrypt.compareSync(password, user.password)

    if(!passwordIsValid) {
      return res.status(401).json({message: "Invalid password"})
    }

    const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})
    res.status(201).send({token})
    
  } catch (err) {
    console.log(err.message);
    res.sendStatus(503);
  }
});

export default route;
