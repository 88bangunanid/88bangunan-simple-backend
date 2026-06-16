const whatsappText = document.querySelector(".whatsapp-text");
const categoryFooter = document.querySelector(".container-category-footer");

window.addEventListener("scroll", () => {
  const scrolledPixels = window.scrollY;

  if (scrolledPixels > 1500) {
    whatsappText.classList.add("text-white");
  } else {
    whatsappText.classList.remove("text-white");
  }
});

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