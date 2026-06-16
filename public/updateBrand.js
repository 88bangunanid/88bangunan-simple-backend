let token = localStorage.getItem('token');

if(!token) {
    window.location.href = "/";
}

const brandImage = document.querySelector("#brandImage");
const brandName = document.querySelector('#brandName');

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const idBrand = urlParams.get("idBrand");

const updateBrandBtn = document.querySelector(".update-brand-btn button");

async function getBrand() {
    let brand;
    const response = await fetch(`http://localhost:3000/api/brands/${idBrand}`, {
        headers: {
            Authorization: token,
        }
    })

    brand = await response.json();
    brandImage.value = brand.brandImage,
    brandName.value = brand.brandName
    return;
}

getBrand();

async function updateBrand(brandImage, brandName) {
    const response = await fetch(`http://localhost:3000/api/brands/${idBrand}`, {
        method: "PUT",
        headers: {
            Authorization: token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({brandImage, brandName})
    })

    const {message} = await response.json()
    return message; 
}

updateBrandBtn.addEventListener('click', async () => {
    let updateBrandValidation = true;

    if(brandImage.value.length === 0) {
        updateBrandValidation = false;
        alert("Gambar brand tidak boleh kosong");
    }

    if(brandName.value.length === 0) {
        updateBrandValidation = false;
        alert("Nama brand tidak boleh kosong");
    }

    if(updateBrandValidation) {
        const response = await updateBrand(brandImage.value, brandName.value)
        if(response === "Brand berhasil diubah"){
            alert(response);
            window.location.href = "/admin"
            return updateBrandValidation
        } 
        else {
            alert("Brand gagal diubah")
            return false 
        }
    }
    else {
        return false;
    }
})