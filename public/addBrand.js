let token = localStorage.getItem('token');

if(!token) {
    window.location.href = "/"
}

const brandImage = document.querySelector("#brandImage");
const brandName = document.querySelector('#brandName');
const addBrandBtn = document.querySelector(".add-brand-btn button");

async function addBrand(brandImage, brandName) {
    const response = await fetch("http://localhost:3000/api/brands", {
        method: "POST",
        headers: {
            Authorization: token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({brandImage, brandName})
    })
    const {message} = await response.json();
    return message;
}

addBrandBtn.addEventListener('click', async () => {
    let addBrandValidation = true;

    if(brandImage.value.length === 0) {
        addBrandValidation = false;
        alert("Gambar brand tidak valid");
        return false;
    }

    if(brandName.value.length === 0) {
        addBrandValidation = false;
        alert("Nama brand tidak valid");
        return false;
    }

    if(addBrandValidation) {
        const response = await addBrand(brandImage.value, brandName.value)
        if(response === "Brand baru berhasil ditambahkan") {
            alert(response)
            window.location.href="/admin"
            return true;
        }
        else {
            alert("Brand gagal ditambahkan")
            return false
        }
    }
})