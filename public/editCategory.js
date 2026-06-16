const token = localStorage.getItem("token");
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const categoryImage = document.querySelector('#categoryImage');
const categoryName = document.querySelector('#categoryName');
const submitBtn = document.querySelector('#submit-btn');

const idKategori = urlParams.get("idKategori");

if (!token) {
  window.location.href = "/admin";
}

async function getCategory() {
    let category;
  const response = await fetch(
    `http://localhost:3000/api/category/${idKategori}`,
    {
      headers: {
        Authorization: token,
      },
    },
  );

  if(response.status === 201 || response.statusText === "Created") {
      category = await response.json()
      categoryImage.value = category.categoryImage
      categoryName.value = category.categoryName
      return true;
  } else {
    alert("Data kategori gagal didapatkan");
    return false;
  }

}

getCategory();

submitBtn.addEventListener('click', () => {
    if(categoryImage.value === "" || categoryImage.value.length < 10) {
        alert("Gambar kategori tidak valid");
        return false;
    }
    if(categoryName.value === "" || categoryName.value.length < 5) {
        alert("Nama kategori tidak valid");
        return false;
    }

    const result = updateCategory(categoryImage.value, categoryName.value)

    if(!result) {
        alert("Kategori produk gagal diubah");
        return false;
    }
    else {
        alert("Kategori produk berhasil diubah");
        window.location.href="/admin";
        return true;
    }
})

async function updateCategory(categoryImage, categoryName) {
    
    let data;
    const response = await fetch(`http://localhost:3000/api/category/${idKategori}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({categoryImage, categoryName})
    })
    data = await response.json();

    if(data.status === 201 || data.message === "Kategori berhasil diubah") {
        return true;
    } 
    else {
        return false;
    }
}


