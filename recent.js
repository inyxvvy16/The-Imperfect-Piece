/* ==========================================
   RECENTLY VIEWED PRODUCTS 👀
========================================== */


const productCards =
document.querySelectorAll(
".product-card"
);



productCards.forEach(card=>{


card.addEventListener(
"click",
()=>{


let product={


name:
card.querySelector("h3")
.textContent,


image:
card.querySelector("img")
.src,


price:
card.querySelector("span")
.textContent


};



let recent =
JSON.parse(
localStorage.getItem("recent")
)
|| [];



recent =
recent.filter(
item=>item.name!==product.name
);



recent.unshift(product);



recent =
recent.slice(0,5);



localStorage.setItem(

"recent",

JSON.stringify(recent)

);



});


});