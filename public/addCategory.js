const token = localStorage.getItem('token');

if(!token) {
    window.location.href = "/";
}

const categoryImage = document.querySelector('#categoryImage');
const categoryName = document.querySelector('#categoryName');
const submitBtn = document.querySelector('#submit-btn');

submitBtn.addEventListener('click', (e) => {
    
    if(categoryImage.value === "" || categoryImage.value.length < 10) {
        alert("Gambar kategori tidak valid");
        return false;
    }
    if(categoryName.value === "" || categoryName.value.length < 5) {
        alert('Nama kategori tidak valid');
        return false; 
    } 

    const result = addCategory(categoryImage.value, categoryName.value);

    if(!result) {
        alert("Kategori gagal ditambahkan");
        return false;
    }
    else {
        alert("Kategori berhasil ditambahkan");
        window.location.href="/admin"
        return true; 
    }

})

async function addCategory(categoryImage, categoryName) {
    let data;
    const response = await fetch("http://localhost:3000/api/category", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({categoryImage, categoryName})
    })

    data = await response.json()

    if(data.message === "Category added successfully!" || data.status === 201) {
        return true;
    }
    else {
        return false;
    }
}

