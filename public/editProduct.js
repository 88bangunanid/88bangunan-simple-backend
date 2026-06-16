const token = localStorage.getItem("token");
const productImage = document.querySelector("#productImage");
const productName = document.querySelector("#productName");
const productPrice = document.querySelector("#productPrice");
const productDescription = document.querySelector("#productDescription");
const stock = document.querySelector("#stock");
const selectCategory = document.querySelector('.select-category')
const submitBtn = document.querySelector('#submit-btn')

if (!token) {
  window.location.href = "/admin";
}

const queryString = window.location.search;

const urlParams = new URLSearchParams(queryString);

const id = urlParams.get("id");

async function getCategories() {
  let categories;

  const response = await fetch("http://localhost:3000/api/category", {
    method: "GET",
    headers: { Authorization: token },
  });

  let categoryOptions = "";

  categories = await response.json();

  categories.forEach(category => (
    categoryOptions+=`<option value="${category.categoryName}">
        ${category.categoryName}
    </option>`
  ))

  return selectCategory.innerHTML = categoryOptions
}

getCategories()

async function getProductValues() {
  let data;
  const response = await fetch(`http://localhost:3000/api/product/${id}`, {
    method: "GET",
    headers: { Authorization: token },
  });

  data = await response.json();
  console.log(data);

  productImage.value = data.productImage;
  productName.value = data.productName;
  productPrice.value = data.productPrice;
  productDescription.value = data.productDescription;
  stock.value = data.stock;

  return data;
}

getProductValues();

submitBtn.addEventListener('click', () => {
    let productDescriptionValue = "";
    if (categoryName.value === "" || categoryName.value.length < 5) {
      alert("Nama kategori tidak valid");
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

    const result = editProduct(categoryName.value, productImage.value, productName.value, productPrice.value, productDescription.value, stock.value)

    if(result) {
        alert("Produk berhasil diubah");
        window.location.href = "/admin"
        return true;
    } else {
        alert("Produk gagal diubah")
        return false;
    }
})

async function editProduct(categoryName, productImage, productName, productPrice, productDescription, stock) {
    let data;
    const response = await fetch(`http://localhost:3000/api/product/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({categoryName, productImage, productName, productPrice, productDescription, stock})
    })
    data = await response.json()

    if(data.status === 201 || data.message === "Produk berhasil diubah") {
        return true
    }
    else {
        return false; 
    }

}


