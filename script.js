let imagem = document.querySelector(".imagem-copao");
let circulo = document.querySelector(".circulo");

function trocaImagem(imgSrc, circuloColor) {
    imagem.src = imgSrc;
    circulo.style.backgroundColor = circuloColor;
}