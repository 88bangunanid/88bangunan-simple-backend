const blogContainer = document.querySelector(".container-blog");
const detailBlogContainer = document.querySelector(".container-detail-blog");
const categoryFooter = document.querySelector(".container-category-footer");

const queryString = window.location.search;

const urlParams = new URLSearchParams(queryString);

const id = Number(urlParams.get("id"));

const whatsappText = document.querySelector(".whatsapp-text");

window.addEventListener("scroll", () => {
  const scrolledPixels = window.scrollY;

  console.log(scrolledPixels);
  if (scrolledPixels > 100) {
    whatsappText.classList.add("text-white");
  } else {
    whatsappText.classList.remove("text-white");
  }
});

async function getDetailBlog(id) {
  let article;
  const response = await fetch(`http://localhost:3000/article/${id}`);

  let blog = "";
  article = await response.json();

  if (Object.keys(article) && Object.keys(article).length > 0) {
    blog += `
        <div>
            <div class="article-image">
                <img src="${article.articleImage}" />
            </div>
            <div class="article-content">
                <h3>${article.articleTitle}</h3>
                <p>${article.articleContent}</p>
            </div>
        </div>`;

    return (detailBlogContainer.innerHTML = blog);
  } else {
    alert("Gagal mendapatkan data detail artikel");
  }
}

async function getBlogs() {
  let blogs;
  let blogLists = "";
  const response = await fetch("http://localhost:3000/article");

  blogs = await response.json();

  blogs.map(
    (blog) =>
      (blogLists += `
        <a href="/guest/blog?id=${blog.id}">
            <div class="blog ${blog.id}">
                <div class="article-image">
                    <img src="${blog.articleImage}" />
                </div>
                <div class="article-content">
                    <h3>${blog.articleTitle}</h3>
                </div>
            </div>
        </a>`),
  );

  return (blogContainer.innerHTML = blogLists);
}

if (id) {
  getDetailBlog(id);
} else {
  getBlogs();
}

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
                        </li>`,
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