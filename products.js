/* ==========================================
   PRODUCTS FILTER SYSTEM 🔍
========================================== */


/* ==========================================
   ELEMENTS
========================================== */


const searchInput =
document.querySelector("#product-search");


const categoryFilter =
document.querySelector("#category-filter");


const sortFilter =
document.querySelector("#sort-filter");


const products =
document.querySelectorAll(
".product-card"
);



const productCount =
document.querySelector(
".product-count"
);



/* ==========================================
   FILTER FUNCTION
========================================== */


function filterProducts(){


    let searchValue =
    searchInput ?
    searchInput.value.toLowerCase()
    :
    "";



    let categoryValue =
    categoryFilter ?
    categoryFilter.value
    :
    "all";



    let visibleProducts = 0;



    products.forEach(product=>{


        let name =
        product
        .querySelector("h3")
        .textContent
        .toLowerCase();



        let category =
        product.dataset.category;



        let matchesSearch =
        name.includes(searchValue);



        let matchesCategory =
        categoryValue==="all"
        ||
        category===categoryValue;



        if(matchesSearch && matchesCategory){


            product.style.display="block";


            visibleProducts++;


        }
        else{


            product.style.display="none";


        }


    });



    if(productCount){


        productCount.textContent =
        visibleProducts +
        " Products Found";


    }


}



/* ==========================================
   SORT PRODUCTS
========================================== */


function sortProducts(){


    const container =
    document.querySelector(".cards");



    if(!container)
    return;



    let productArray =
    Array.from(products);



    let value =
    sortFilter.value;



    productArray.sort((a,b)=>{


        let priceA =
        Number(
        a.querySelector("span")
        .textContent
        .replace(/[^0-9]/g,"")
        );



        let priceB =
        Number(
        b.querySelector("span")
        .textContent
        .replace(/[^0-9]/g,"")
        );



        if(value==="low"){


            return priceA-priceB;


        }



        if(value==="high"){


            return priceB-priceA;


        }



        return 0;


    });



    productArray.forEach(product=>{


        container.appendChild(product);


    });


}



/* ==========================================
   EVENTS
========================================== */


if(searchInput){

    searchInput.addEventListener(
    "input",
    filterProducts
    );

}



if(categoryFilter){

    categoryFilter.addEventListener(
    "change",
    filterProducts
    );

}



if(sortFilter){

    sortFilter.addEventListener(
    "change",
    sortProducts
    );

}



/* ==========================================
   START
========================================== */


filterProducts();