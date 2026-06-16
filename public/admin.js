
let token = localStorage.getItem("token");
let categoryContainer = document.querySelector(".category-container");
let productContainer = document.querySelector(".product-container");
let articleContainer = document.querySelector(".article-container");
let brandContainer = document.querySelector(".brand-container-outer");

if (!token) {
  window.location.href = "/";
}

function logOut() {
  localStorage.removeItem("token");
  window.location.href = "/admin";
}

async function getCategories() {
  let categories;

  const response = await fetch("http://localhost:3000/api/category", {
    headers: { Authorization: token },
  });

  let categoryList = "";
  categories = await response.json();

  categories.forEach(
    (category, index) =>
      (categoryList += `
        <div style="border: .5px solid gray; padding: 8px; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; justify-content: space-between; overflow: hidden;" class="category ${index}">
            <img style="width: full; height: 120px; border-radius: 50%;" src="${category.categoryImage}"/>
            <p style="text-align: center;">${category.categoryName}</p>
            <div class='container-btn' style="display: flex; align-items: center; justify-content: center;">
              <a href="/admin/editCategory?idKategori=${category.id}">
                <button class="edit-btn">Ubah</button>
              </a>
              <button class="delete-btn" onClick="deleteCategory(${category.id})">Hapus</button>
            </div>  
        </div>
    `),
  );

  return (categoryContainer.innerHTML = categoryList);
}

getCategories();

async function getProducts() {
  let products;
  const response = await fetch("http://localhost:3000/api/product", {
    headers: { Authorization: token },
  });

  products = await response.json();

  let productList = "";

  products.forEach(
    (product, index) =>
      (productList += `
            <div style="border: .5px solid gray; border-radius: 10px; display: flex; flex-direction: column; justify-content: space-between; height: 300px;" class="product-${index}">
                <div style="display: flex; justify-content: center;">
                    <img style="width: full; height: 150px; margin: auto;" src=${product.productImage} alt="https://t4.ftcdn.net/jpg/06/57/37/01/360_F_657370150_pdNeG5pjI976ZasVbKN9VqH1rfoykdYU.jpg"/>
                </div>
                <div style="padding: 8px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px 0;">
                    <h3>${product.productName}</h3>
                    <p id="product-price">Rp${product.productPrice.toLocaleString("ID", { styles: "currency", currency: "IDR" })}</p>
                </div>

                    <div style="padding: 8px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between">
                        <div>
                            <p style="color: gray;">${product.stock > 0 ? `Tersedia ${product.stock}` : "Habis"}</p>
                        </div>
                        <div class="container-btn">
                            <a href="/admin/editProduct?id=${product.id}">
                                <button class="edit-btn">Ubah</button>
                            </a>
                                <button class="delete-btn" onClick=deleteProduct(${product.id})>Hapus</button>
                        </div>
                    </div>
                
            </div>
        `),
  );

  return (productContainer.innerHTML = productList);
}

getProducts();

async function deleteProduct(id) {
  let result;
  const response = await fetch(`http://localhost:3000/api/product/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: token,
    },
  });

  result = await response.json();

  if (result.status === 201 || result.message === "Produk berhasil dihapus") {
    alert(result.message);
    window.location.href = "/admin";
    return true;
  } else {
    alert(`${result.status}-${result.message}`);
    return false;
  }
}

async function deleteCategory(id) {
  let category;
  const responseCategory = await fetch(
    `http://localhost:3000/api/category/${id}`,
    {
      headers: {
        Authorization: token,
      },
    },
  );
  category = await responseCategory.json();

  const confirmationDelete = confirm(
    `Apakah anda yakin ingin menghapus produk ${category.categoryName}`,
  );

  if (confirmationDelete) {
    let data;
    const responseDelete = await fetch(
      `http://localhost:3000/api/category/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: token,
        },
      },
    );
    data = await responseDelete.json();

    if (
      data.status === 201 ||
      data.message === "Kategori produk berhasil terhapus"
    ) {
      alert(data.message);
      window.location.href = "/admin";
      return true;
    } else {
      alert("Kategori produk gagal dihapus");
      return false;
    }
  } else {
    return;
  }
}

async function getArticles() {
  let articles;
  const response = await fetch("http://localhost:3000/api/article", {
    headers: {
      Authorization: token,
    },
  });
  let articleLists = "";
  articles = await response.json();

  articles.map(
    (article) =>
      (articleLists += `
        
          <div class="article ${article.id}">
            <div class="article-image">
              <img src="${article.articleImage}"/>
            </div>
            <div class="article-title">
              <h4>${article.articleTitle}</h4>
            </div>
            <div class="article-content">
              <div class="button-container">
                <a href="/admin/updateArticle?idArticle=${article.id}">
                  <button>Ubah</button>
                </a>
                <button class="delete-article-btn" data-article-id="${article.id}">Hapus</button>
              </div>
            </div>
          </div>
        
      `),
  );

  return (articleContainer.innerHTML = articleLists);
}

getArticles();

async function getBrands() {
  let brands;

  let brandInner = "";
  const response = await fetch("http://localhost:3000/api/brands", {
    headers: {
      Authorization: token,
    },
  });
  brands = await response.json();

  brands.map((brand) => {
    brandInner += `<div class="brand ${brand.id}">
      <img src="${brand.brandImage}"/>
      <p style="text-align: center; font-weight: bold; font-size: 19px; margin: 10px 0;">${brand.brandName}</p>
      <div class="action-brand-btn">
        <a href="/admin/updateBrand?idBrand=${brand.id}">
          <button class="edit-btn">Ubah</button>
        </a>
        <button class="delete-brand-btn delete-btn" data-brand-id=${brand.id} >Hapus</button>
      </div>
    </div>`;
  });

  return (brandContainer.innerHTML = brandInner);
}

getBrands();


document.body.addEventListener("click", async (e) => {
  if (e.target.className === "delete-article-btn") {
    const articleId = e.target.dataset.articleId;

    const confirmationDelete = confirm(
      `Apakah anda yakin ingin menghapus artikel ${articleId} ?`,
    );

    if (confirmationDelete) {
      const response = await fetch(
        `http://localhost:3000/api/article/${articleId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: token,
          },
        },
      );

      const { message } = await response.json();

      if (message === "Artikel berhasil dihapus") {
        window.location.href = "/admin";
        return true;
      } else {
        alert("Artikel gagal dihapus");
        return false;
      }
    } else {
      return false;
    }
  }
});

async function deleteBrand(id) {
  const response = await fetch(`http://localhost:3000/api/brands/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: token,
      "Content-Type": "application/json"
    }
  })
  const {message} = await response.json();
  return message;
}

document.body.addEventListener('click', async (e) => {
  if(e.target.classList.contains('delete-brand-btn')) {
    const idBrand = e.target.dataset.brandId
    const confirmationDelete = confirm(`Apakah anda yakin ingin menghapus brand - ${idBrand}`)
    if(confirmationDelete) {
      const response = await deleteBrand(idBrand)
      if(response === "Brand berhasil dihapus") {
        alert(response)
        window.location.href="/admin"
        return true   
      } 
      else {
        alert("Brand gagal dihapus")
        return false
      }

    } 
    else {
      return;
    }
  }
})

// setTimeout(() => {
//   const deleteArticleBtn = document.getElementsByClassName(".delete-article-btn");

//   if (deleteArticleBtn.length > 0) {
//     deleteArticleBtn.forEach(btn => (
//        articleId = btn.dataset.articleId

//        btn.addEventListener("click", async () => {
//       const response = await fetch(
//         `http://localhost:3000/api/article/${articleId}`,
//         {
//           method: "DELETE",
//           headers: {
//             Authorization: token,
//           },
//         },
//       );

//       const result = await response.json();
//       if (result.message === "Artikel berhasil dihapus") {
//         window.location.href = "/admin";
//         return true;
//       } else {
//         return false;
//       }
//     });
//     ))

//   }
// }, 100);
