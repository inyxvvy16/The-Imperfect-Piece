/* ==========================================
   WISHLIST JAVASCRIPT ❤️
========================================== */


/* ==========================================
   WISHLIST DATA
========================================== */


let wishlist =
JSON.parse(localStorage.getItem("wishlist")) || [];



/* ==========================================
   ELEMENTS
========================================== */


const wishlistCount =
document.querySelector(".wishlist-count");



const wishlistButtons =
document.querySelectorAll(".wishlist-btn");



/* ==========================================
   ADD / REMOVE WISHLIST
========================================== */


wishlistButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const card =
        button.closest(".card, .product-card");



        const name =
        card.querySelector("h3").textContent;



        const image =
        card.querySelector("img").src;



        const price =
        card.querySelector("span")
        .textContent;



        const product = {

            name:name,
            image:image,
            price:price

        };



        const exists =
        wishlist.find(
        item=>item.name===name
        );



        if(exists){


            wishlist =
            wishlist.filter(
            item=>item.name!==name
            );


            button.innerHTML="♡";

            button.classList.remove(
            "liked"
            );


        }
        else{


            wishlist.push(product);


            button.innerHTML="♥";


            button.classList.add(
            "liked"
            );


            button.classList.add(
            "heart-pop"
            );


            setTimeout(()=>{

                button.classList.remove(
                "heart-pop"
                );

            },500);


        }



        saveWishlist();

        updateWishlist();



    });


});



/* ==========================================
   SAVE WISHLIST
========================================== */


function saveWishlist(){


    localStorage.setItem(

        "wishlist",

        JSON.stringify(wishlist)

    );


}



/* ==========================================
   UPDATE COUNTER
========================================== */


function updateWishlist(){


    if(wishlistCount){


        wishlistCount.textContent =
        wishlist.length;


    }


}



/* ==========================================
   LOAD ACTIVE HEARTS
========================================== */


function loadWishlist(){


    wishlistButtons.forEach(button=>{


        const card =
        button.closest(".card, .product-card");


        if(card){


            const name =
            card.querySelector("h3")
            .textContent;



            const exists =
            wishlist.some(
            item=>item.name===name
            );



            if(exists){


                button.innerHTML="♥";


                button.classList.add(
                "liked"
                );


            }


        }


    });


}



/* ==========================================
   START
========================================== */


updateWishlist();

loadWishlist();