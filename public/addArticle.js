let token = localStorage.getItem('token');
if(!token) {
    window.location.href = "/"
}

const addArticleBtn = document.querySelector('.add-article-btn button');
const articleImage = document.querySelector('#articleImage');
const articleTitle = document.querySelector('#articleTitle');
const articleContent = document.querySelector('#articleContent');

let validArticle = true;

async function addArticle(articleImage, articleTitle, articleContent) {
    const response = await fetch("http://localhost:3000/api/article", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({articleImage, articleTitle, articleContent})
    })

    const {message} = await response.json();
    
    if(message && message === "artikel berhasil ditambahkan") {
        return true
    }
    else {
        return false
    }
}

addArticleBtn.addEventListener('click', async (e) => {
    if(articleImage.value === "") {
        validArticle = false
        alert("Gambar artikel tidak boleh kosong")
    }
    if(articleTitle.value === "") {
        validArticle = false
        alert("Judul artikel tidak boleh kosong")
    }
    if(articleContent.value === "") {
        validArticle = false
        alert("Konten artikel tidak boleh kosong")
    }

    if(!validArticle) {
        alert("Artikel gagal ditambahkan, karena terdapat data yang dimasukkan tidak valid")
        return false 
    }

    const validResponse = await addArticle(articleImage.value, articleTitle.value, articleContent.value)
    console.log(validResponse);
    if(!validResponse) {
        alert("Artikel gagal ditambahkan")
        return false 
    }
    else {
        alert("Artikel berhasil ditambahkan");
        window.location.href="/admin"
        return true;
    }
})