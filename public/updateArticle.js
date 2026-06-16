let token = localStorage.getItem('token');
const articleImage = document.querySelector("#articleImage");
const articleTitle = document.querySelector("#articleTitle");
const articleContent = document.querySelector("#articleContent");

if(!token) {
    window.location.href = "/"
}

const queryString = window.location.search
const urlParams = new URLSearchParams(queryString)
const idArticle = urlParams.get("idArticle")

const updateArticleBtn = document.querySelector('.update-article-btn button');

async function getArticle() {
    let article;
    const response = await fetch(`http://localhost:3000/api/article/${idArticle}`, {
        headers: {
            Authorization: token
        }
    })
    article = await response.json();
    return (
        articleImage.value = article.articleImage,
        articleTitle.value = article.articleTitle,
        articleContent.value = article.articleContent
    )
}

getArticle();

async function updateArticle(articleImage, articleTitle, articleContent) {
    const response = await fetch(`http://localhost:3000/api/article/${idArticle}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({articleImage, articleTitle, articleContent})
    })

    const {message} = await response.json();
    return message;
}

updateArticleBtn.addEventListener('click', async () => {
    let updateArticleValidation = true;

    if(articleImage.value.length == 0) {
        updateArticleValidation = false;
        alert("Gambar Artikel tidak valid");
        return false
    }
    if(articleTitle.value.length == 0) {
        updateArticleValidation = false;
        alert("Judul Artikel tidak valid");
        return false 
    }
    if(articleContent.value.length == 0) {
        updateArticleValidation = false;
        alert("Konten artikel tidak valid");
        return false;
    }

    if(updateArticleValidation) {
        const response = await updateArticle(articleImage.value, articleTitle.value, articleContent.value);


        if(response === "artikel berhasil diubah") {
            alert(response)
            window.location.href = "/admin"
            return true;
        }
        else {
            alert("Artikel gagal diubah");
            return false;
        }
    }

})
