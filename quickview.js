/* ==========================================
   PRODUCT QUICK VIEW ✨
========================================== */


const quickButtons =
document.querySelectorAll(".quick-view-btn");


const quickModal =
document.querySelector(".quick-modal");



const quickImage =
document.querySelector(".quick-image");


const quickTitle =
document.querySelector(".quick-title");


const quickDescription =
document.querySelector(".quick-description");


const quickPrice =
document.querySelector(".quick-price");



const closeQuick =
document.querySelector(".quick-close");



const quickAdd =
document.querySelector(".quick-add");



let selectedProduct = {};



/* ==========================================
   OPEN POPUP
========================================== */


quickButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const card =
        button.closest(
        ".card, .product-card"
        );



        selectedProduct={


            name:
            card.querySelector("h3")
            .textContent,


            image:
            card.querySelector("img")
            .src,


            description:
            card.querySelector("p")
            .textContent,


            price:
            card.querySelector("span")
            .textContent



        };



        quickImage.src =
        selectedProduct.image;



        quickTitle.textContent =
        selectedProduct.name;



        quickDescription.textContent =
        selectedProduct.description;



        quickPrice.textContent =
        selectedProduct.price;



        quickModal.classList.add(
        "show"
        );


    });


});



/* ==========================================
   CLOSE POPUP
========================================== */


if(closeQuick){


closeQuick.addEventListener(
"click",
()=>{


    quickModal.classList.remove(
    "show"
    );


});


}



/* ==========================================
   ADD TO CART FROM POPUP
========================================== */


if(quickAdd){


quickAdd.addEventListener(
"click",
()=>{


    let priceNumber =
    Number(
    selectedProduct.price
    .replace(/[^0-9]/g,"")
    );



    addToCart(
    selectedProduct.name,
    priceNumber
    );



});


}