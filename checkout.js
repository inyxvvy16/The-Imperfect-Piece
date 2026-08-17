/* ==========================================
   CHECKOUT JAVASCRIPT 💳
========================================== */


/* ==========================================
   CART DATA
========================================== */


let checkoutCart =
JSON.parse(localStorage.getItem("cart")) || [];



/* ==========================================
   ELEMENTS
========================================== */


const checkoutItems =
document.querySelector(".checkout-items");


const checkoutTotal =
document.querySelector(".checkout-total");


const checkoutForm =
document.querySelector(".checkout-form");



/* ==========================================
   DISPLAY ORDER
========================================== */


function displayCheckout(){


    if(!checkoutItems)
    return;



    checkoutItems.innerHTML="";



    let total = 0;



    checkoutCart.forEach(item=>{


        let itemBox =
        document.createElement("div");



        itemBox.classList.add(
        "checkout-product"
        );



        itemBox.innerHTML=`

        <h3>${item.name}</h3>

        <p>
        Quantity: ${item.quantity}
        </p>

        <p>
        ₱${item.price * item.quantity}
        </p>

        `;



        checkoutItems.appendChild(
        itemBox
        );



        total +=
        item.price *
        item.quantity;


    });



    if(checkoutTotal){


        checkoutTotal.textContent =
        "Total: ₱" + total;


    }


}



/* ==========================================
   SUBMIT ORDER
========================================== */


if(checkoutForm){


checkoutForm.addEventListener(
"submit",
(e)=>{


    e.preventDefault();



    const customer = {


        name:
        document.querySelector("#customer-name").value,


        email:
        document.querySelector("#customer-email").value,


        address:
        document.querySelector("#customer-address").value,


        payment:
        document.querySelector("#payment-method").value



    };



    let orders =
    JSON.parse(
    localStorage.getItem("orders")
    )
    || [];



    orders.push({


        customer:customer,


        products:checkoutCart,


        date:new Date()
        .toLocaleString()



    });



    localStorage.setItem(

        "orders",

        JSON.stringify(orders)

    );



    alert(
    "Order Confirmed! Thank you 🤎"
    );



    localStorage.removeItem(
    "cart"
    );



    window.location.href=
    "index.html";



});


}



/* ==========================================
   START
========================================== */


displayCheckout();