const categoryInner = document.querySelector(".container-category-inner");
const categoryFooter = document.querySelector(".container-category-footer");
const articleLists = document.querySelector(".article-lists-inner");
const whatsappText = document.querySelector(".whatsapp-text");
const brandLists = document.querySelector(".brand-lists-inner");

window.addEventListener("scroll", () => {
  const scrolledPixels = window.scrollY;

  console.log(scrolledPixels);
  if (scrolledPixels > 2500) {
    whatsappText.classList.add("text-white");
  } else {
    whatsappText.classList.remove("text-white");
  }
});

async function getCategories() {
  let categories;
  const response = await fetch("http://localhost:3000/category");

  let categoryList = "";
  categories = await response.json();

  if (typeof categories === "object" && categories.length > 0) {
    categories.forEach(
      (category, index) =>
        (categoryList += `<div class="category ${index}" style="text-align: center; display: flex; flex-direction: column; justify-content: space-evenly; border: .3px solid gray; padding: 10px 5px; box-sizing: border-box;">
                <a style="text-decoration: none; color: black;" href="/guest/product?idCategory=${category.id}">
                    <div style="border-radius: 50%; position: relative;">
                        <img style="width: 100%; height: 125px;" src="${category.categoryImage}" />
                    </div>
                    <p style="display: flex; justify-content: center;">${category.categoryName}</p>
                </a>
            </div>`),
    );

    return (categoryInner.innerHTML = categoryList);
  } else {
    alert("Data kategori produk gagal didapatkan");
    return;
  }
}

getCategories();

async function getProductsByCategory(idCategory) {
  let products;
  const response = await fetch(
    `http://localhost:3000/product/productByCategory/${idCategory}`,
  );

  products = await response.json();
  return products;
}

async function getCategoriesFooter() {
  let categories;

  let categoryLists = "";
  const response = await fetch("http://localhost:3000/category");

  categories = await response.json();

  if (Object.keys(categories) && Object.keys(categories).length > 0) {
    categories.map(async (category) => {
      const productByCategories = await getProductsByCategory(category.id);
      categoryLists += `
            <div class="category ${category.id}">
                <h4>${category.categoryName}</h4>
                <ul>
                    ${productByCategories.map(
                      (product) =>
                        `<li>
                            <a style="color: gray; font-size: 15px;" href="/guest/product?idProduct=${product.id}">
                                ${product.productName}                            
                            </a>
                        </li>`
                    )}
                </ul>
            </div>`;
      return (categoryFooter.innerHTML = categoryLists);
    });
  } else {
    alert("Gagal mendapatkan data kategori produk");
    return false;
  }
}

getCategoriesFooter();

async function getArticles() {
  let articles;
  const response = await fetch("http://localhost:3000/article");

  let articleList = "";
  articles = await response.json();

  articles.map(
    (article) =>
      (articleList += `
        <a href="/guest/blog?id=${article.id}">
            <div class="article ${article.id}">
                <div class="article-image">
                    <img src="${article.articleImage}" />
                </div>
                <div class="article-content">
                    <h3>${article.articleTitle}</h3>
                </div>
            </div>
        </a>`),
  );

  return (articleLists.innerHTML = articleList);
}

getArticles();

async function getBrands() {
  let brands;
  let brandList = "";
  const response = await fetch("http://localhost:3000/brands");
  brands = await response.json();

  brands.map(
    (brand) =>
      (brandList += `
            <div class="brand ${brand.id}">
                <img src="${brand.brandImage}" />
            </div>
        `),
  );

  return (brandLists.innerHTML = brandList);
}

getBrands();

const items = document.querySelectorAll(".accordion button");

function toggleAccordion() {
  const itemToggle = this.getAttribute("aria-expanded");

  for (i = 0; i < items.length; i++) {
    items[i].setAttribute("aria-expanded", "false");
  }

  if (itemToggle == "false") {
    this.setAttribute("aria-expanded", "true");
  }
}

items.forEach((item) => item.addEventListener("click", toggleAccordion));