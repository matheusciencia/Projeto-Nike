const body = document.querySelector("body")
const shoe = document.querySelector(".nike-shoe")
const buttonCarrinho = document.querySelector(".button-carrinho")


function changeVisual (color, img){
    shoe.classList.add ("change-effect")
    body.style.background = color
    buttonCarrinho.style.background = color
    setTimeout(() => {
        shoe.classList.remove ("change-effect")
    }, 500);
    shoe.src = img
}
