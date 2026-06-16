const token = localStorage.getItem("token");

const selectCategory = document.querySelector(".select-category");
const categoryName = document.querySelector("#categoryName");
const brandName = document.querySelector("#brandName");
const productImage = document.querySelector("#productImage");
const productName = document.querySelector("#productName");
const productPrice = document.querySelector("#productPrice");
const productDescription = document.querySelector("#productDescription");
const stock = document.querySelector("#stock");

const submitBtn = document.querySelector("#submit-btn");

if (!token) {
  window.location.href = "/";
}

async function getCategories() {
  let categories;
  const response = await fetch("http://localhost:3000/api/category", {
    headers: { Authorization: token },
  });

  let categoryNameList = "";
  categories = await response.json();

  categories.forEach(
    (category) =>
      (categoryNameList += `<option value="${category.categoryName}">
            ${category.categoryName}
        </option>`)
  );

  return selectCategory.innerHTML = categoryNameList
}

getCategories()

async function getBrands() {
  let brands;

  let option = "";
  const response = await fetch("http://localhost:3000/api/brands", {
    headers: {
      Authorization: token
    }
  })
  brands = await response.json();

  brands.map(brand => (
    option+=`
      <option value=${brand.brandName}>
        ${brand.brandName}
      </option>
    `
  ))

  return brandName.innerHTML = option;
}

getBrands();

submitBtn.addEventListener("click", (e) => {
  let productDescriptionValue = "";
  if (categoryName.value === "" || categoryName.value.length < 5) {
    alert("Nama kategori tidak valid");
    return false;
  }
  if(brandName.value === "" || brandName.value.length === 0) {
    alert("Nama brand tidak valid");
    return false;
  }
  if (productImage.value === "" || productImage.value.length < 10) {
    alert("Gambar produk tidak valid");
    return false;
  }
  if (productName.value === "" || productName.value.length < 5) {
    alert("Nama produk tidak valid");
    return false;
  } 
  if (Number(productPrice.value) < 0) {
    alert("Harga produk tidak valid");
    return false;
  }
  if (productDescription.value.length > 0) {
    productDescriptionValue = productDescription.value;
  }
  if (Number(stock.value) < 0) {
    alert("Stok produk tidak valid");
    return false;
  }

  const result = addProduct(
    categoryName.value,
    brandName.value,
    productImage.value,
    productName.value,
    Number(productPrice.value),
    productDescriptionValue,
    Number(stock.value),
  );

  console.log(result);

  if (!result) {
    alert("Produk gagal ditambahkan");
    return false;
  } else {
    alert("Produk berhasil ditambahkan");
    window.location.href="/admin"
    return true;
  }
});

async function addProduct(
  categoryName,
  brandName,
  productImage,
  productName,
  productPrice,
  productDescription,
  stock,
) {
  let data;
  const response = await fetch("http://localhost:3000/api/product", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({
      categoryName,
      brandName,
      productImage,
      productName,
      productPrice,
      productDescription,
      stock,
    }),
  });

  data = await response.json();
  if (data.status === 201 || data.message === "Product added successfully") {
    return true;
  } else {
    return false;
  }
}

