const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const containerOuter = document.querySelector(".container-content-outer");
const categoryInner = document.querySelector(".container-category-inner-lists");
const contentInner = document.querySelector(".container-content-inner");
const containerListsProductInner = document.querySelector(
  ".container-lists-products-inner",
);
const idCategory = Number(urlParams.get("idCategory"));
const idProduct = Number(urlParams.get("idProduct"));
const categoryFooter = document.querySelector(".container-category-footer");

const whatsappText = document.querySelector(".whatsapp-text");

window.addEventListener("scroll", () => {
  const scrolledPixels = window.scrollY;

  console.log(scrolledPixels);
  if (scrolledPixels > 300) {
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

  categories.forEach((category, index) => {
    if (category.id === idCategory) {
      return (categoryList += `<li>
                    <a style="color: rgb(255,150,0); text-decoration: none; font-weight: bold;" href="/guest/product?idCategory=${category.id}">${category.categoryName}</a>
                </li>`);
    } else {
      return (categoryList += `<li>
                    <a style="color: black; text-decoration: none;" href="/guest/product?idCategory=${category.id}">${category.categoryName}</a>
                </li>`);
    }
  });

  return (categoryInner.innerHTML = categoryList);
}

getCategories();

async function getProductByCategory() {
  let products;
  const response = await fetch(
    `http://localhost:3000/product/productByCategory/${idCategory}`,
  );

  let productLists = "";
  products = await response.json();

  if (typeof products === "object" && products.length > 0) {
    products.forEach(
      (product, index) =>
        (productLists += `
        <a href="/guest/product?idProduct=${product.id}">
          <div class="product ${product.id}}">
              <div class="product-image">
                  <img src="${product.productImage}" />
              </div>
              <div class="product-content">
                  <h4>${product.productName}</h4>
              </div>
              <div class="product-price">
                  <h3>Rp${product.productPrice.toLocaleString("id", { styles: "currency", currency: "IDR" })}</h3>
              </div>
          </div>
        </a>
        `),
    );

    return (contentInner.innerHTML = productLists);
  } else {
    alert("Gagal mendapatkan data produk");
    return;
  }
}

async function getDetailProduct() {
  let product;

  let productDetail = "";
  const response = await fetch(`http://localhost:3000/product/${idProduct}`);

  product = await response.json();

  if (Object.keys(product) && Object.keys(product).length > 0) {
    productDetail += `
      <div class="product-detail-image">
        <img src="${product.productImage}" />
      </div>
      <div class="product-detail-content">
        <div class="productName">
          <h3 class="productName-content">${product.productName}</h3>
        </div>
        <div class="productPricenDescription">
          <h5>Rp${product.productPrice}</h5>
          <p>${product.productDescription}</p>
        </div>
        <div class="product-detail-btn">
          <button class="checkout-btn" data-product="${product.productName}">Beli Sekarang</button>
          <p>Tersedia ${product.stock}</p>
        </div>
      </div>
    `;

    return (containerOuter.innerHTML = productDetail);
  } else {
    alert("Gagal mendapatkan data detail produk");
    return true;
  }
}

async function getExceptedProducts(idProduct) {
  let exceptedProducts;

  let exceptedProductList = "";
  const response = await fetch(
    `http://localhost:3000/product/exceptedProducts/${idProduct}`,
  );

  exceptedProducts = await response.json();
  console.log(exceptedProducts);
  exceptedProducts.map(
    (exceptedProduct) =>
      (exceptedProductList += `
        <a href="/guest/product?idProduct=${exceptedProduct.id}">
          <div class="product ${exceptedProduct.id}">
            <div class="product-image">
                <img src="${exceptedProduct.productImage}" />
            </div>
            <div class="product-content">
                <h4>${exceptedProduct.productName}</h4>
            </div>
            <div class="product-price">
                <h3>Rp${exceptedProduct.productPrice.toLocaleString("id", { styles: "currency", currency: "IDR" })}</h3>
            </div>
          </div>
        </a>
    `),
  );

  return (containerListsProductInner.innerHTML = exceptedProductList);
}

if (idCategory) {
  getProductByCategory();
} else if (idProduct) {
  getDetailProduct();
  getExceptedProducts(idProduct);
} else {
  getProducts();
}

document.body.addEventListener("click", (e) => {
  if (e.target.className === "checkout-btn") {
    const namaProduk = e.target.dataset.product;

    const message = `Halo min88, saya ingin pesan ${namaProduk}`;
    const urlEncodedMessage = encodeURIComponent(message);

    const whatsappNumber = "6288290773955";
    const urlWhatsapp = `https://wa.me/${whatsappNumber}?text=${urlEncodedMessage}`;

    window.open(urlWhatsapp, "_blank");
  }
});

async function getProducts() {
  let products;
  const response = await fetch("http://localhost:3000/product");

  let productLists = "";
  products = await response.json();

  products.map(
    (product) =>
      (productLists += `
        <a href="/guest/product?idProduct=${product.id}">
          <div class="product ${product.id}">
            <div class="product-image">
                <img src="${product.productImage}"/>
            </div>
            <div class="product-content">
                <h4>${product.productName}</h4>
            </div>
            <div class="product-price">
                <h3>Rp${product.productPrice.toLocaleString("id", { styles: "currency", currency: "IDR" })}</h3>
            </div>
        </div>
        </a>
      `),
  );

  return (contentInner.innerHTML = productLists);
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