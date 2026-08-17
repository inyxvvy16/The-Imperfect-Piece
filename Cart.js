/* =========================================================
   THE IMPERFECT PIECE
   COMPLETE CART SYSTEM
   ========================================================= */


/* =========================================================
   CART STORAGE
   ========================================================= */

const CART_KEY = "theImperfectPieceCart";


function getCart() {

    try {

        return JSON.parse(
            localStorage.getItem(CART_KEY)
        ) || [];

    } catch (error) {

        return [];

    }

}


function saveCart(cart) {

    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
    );

}


/* =========================================================
   ADD TO CART
   ========================================================= */

function addToCart(product) {

    const cart = getCart();

    const productId =
        product.id ||
        product.name;

    const existing =
        cart.find(item => item.id === productId);


    if (existing) {

        existing.quantity += 1;

    } else {

        cart.push({

            id: productId,

            name:
                product.name || "Product",

            price:
                Number(product.price) || 0,

            image:
                product.image || "",

            quantity: 1

        });

    }


    saveCart(cart);

    updateCartCount();

    showCartMessage(
        `${product.name || "Product"} added to cart`
    );

}


/* =========================================================
   REMOVE PRODUCT
   ========================================================= */

function removeFromCart(index) {

    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

    renderCart();

    updateCartCount();

}


/* =========================================================
   CHANGE QUANTITY
   ========================================================= */

function changeQuantity(index, amount) {

    const cart = getCart();

    if (!cart[index]) return;


    cart[index].quantity += amount;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart(cart);

    renderCart();

    updateCartCount();

}


/* =========================================================
   CLEAR CART
   ========================================================= */

function clearCart() {

    const cart = getCart();

    if (cart.length === 0) return;


    const confirmed =
        confirm(
            "Are you sure you want to clear your cart?"
        );


    if (!confirmed) return;


    localStorage.removeItem(CART_KEY);

    renderCart();

    updateCartCount();

}


/* =========================================================
   CART COUNT
   ========================================================= */

function updateCartCount() {

    const cart = getCart();

    const totalItems =
        cart.reduce(
            (total, item) =>
                total +
                Number(item.quantity || 0),
            0
        );


    document
        .querySelectorAll(".cart-count")
        .forEach(counter => {

            counter.textContent =
                totalItems;

        });

}


/* =========================================================
   CART TOTAL
   ========================================================= */

function getCartTotal() {

    const cart = getCart();

    return cart.reduce(

        (total, item) => {

            return total +
                (
                    Number(item.price) *
                    Number(item.quantity)
                );

        },

        0

    );

}


/* =========================================================
   PRICE FORMAT
   ========================================================= */

function formatPrice(price) {

    return "₱" +
        Number(price).toLocaleString(
            "en-PH",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

}


/* =========================================================
   RENDER CART
   ========================================================= */

function renderCart() {

    const cartItems =
        document.querySelector(".cart-items");

    const cartTotal =
        document.querySelector(".cart-total");


    if (!cartItems) return;


    const cart = getCart();


    /* EMPTY CART */

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛍️
                </div>

                <h3>
                    Your Cart is Empty
                </h3>

                <p>
                    Discover something beautiful
                    and add it to your collection.
                </p>

                <a
                    href="index.html"
                    class="continue-shopping"
                >
                    Continue Shopping
                </a>

            </div>

        `;


        if (cartTotal) {

            cartTotal.innerHTML = `
                Total:
                <strong>₱0.00</strong>
            `;

        }

        return;

    }


    /* PRODUCTS */

    cartItems.innerHTML = cart.map(
        (item, index) => {

            return `

                <div
                    class="cart-product"
                    data-index="${index}"
                >

                    <div class="cart-product-image">

                        ${
                            item.image

                            ?

                            `
                            <img
                                src="${item.image}"
                                alt="${item.name}"
                                onerror="
                                    this.style.display='none';
                                    this.nextElementSibling.style.display='flex';
                                "
                            >

                            <div
                                class="no-image"
                                style="display:none;"
                            >
                                ✦
                            </div>
                            `

                            :

                            `
                            <div class="no-image">
                                ✦
                            </div>
                            `
                        }

                    </div>


                    <div class="cart-product-info">

                        <h3>
                            ${item.name}
                        </h3>

                        <p class="cart-product-price">
                            ${formatPrice(item.price)}
                        </p>


                        <div class="quantity-controls">

                            <button
                                type="button"
                                onclick="changeQuantity(${index}, -1)"
                            >
                                −
                            </button>

                            <span>
                                ${item.quantity}
                            </span>

                            <button
                                type="button"
                                onclick="changeQuantity(${index}, 1)"
                            >
                                +
                            </button>

                        </div>

                    </div>


                    <div class="cart-product-right">

                        <strong>
                            ${
                                formatPrice(
                                    item.price *
                                    item.quantity
                                )
                            }
                        </strong>


                        <button
                            class="remove-product"
                            type="button"
                            onclick="removeFromCart(${index})"
                            aria-label="Remove ${item.name}"
                        >
                            ×
                        </button>

                    </div>

                </div>

            `;

        }

    ).join("");


    if (cartTotal) {

        cartTotal.innerHTML = `
            Total:
            <strong>
                ${formatPrice(getCartTotal())}
            </strong>
        `;

    }

}


/* =========================================================
   GO TO CART
   ========================================================= */

function openCart() {

    window.location.href =
        "cart.html";

}


/* =========================================================
   CART ICON
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        updateCartCount();


        /* Cart page */

        if (
            window.location.pathname
                .toLowerCase()
                .includes("cart.html")
        ) {

            renderCart();

        }


        /* Index / other pages */

        document
            .querySelectorAll(".cart-icon")
            .forEach(icon => {

                icon.addEventListener(
                    "click",
                    openCart
                );

            });

    }
);


/* =========================================================
   DATA ATTRIBUTE ADD-TO-CART
   ========================================================= */

document.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                "[data-add-to-cart]"
            );


        if (!button) return;


        const product = {

            id:
                button.dataset.id ||
                button.dataset.name,

            name:
                button.dataset.name,

            price:
                Number(
                    button.dataset.price
                ),

            image:
                button.dataset.image || ""

        };


        addToCart(product);

    }
);


/* =========================================================
   NOTIFICATION
   ========================================================= */

function showCartMessage(message) {

    let notification =
        document.getElementById(
            "cartNotification"
        );


    if (!notification) {

        notification =
            document.createElement("div");

        notification.id =
            "cartNotification";

        document.body.appendChild(
            notification
        );

    }


    notification.textContent =
        "✓ " + message;


    notification.classList.add(
        "show"
    );


    clearTimeout(
        window.cartNotificationTimer
    );


    window.cartNotificationTimer =
        setTimeout(
            function () {

                notification.classList.remove(
                    "show"
                );

            },
            2200
        );

}


/* =========================================================
   COMPLETE LUXURY CART CSS
   ========================================================= */

const cartStyle =
    document.createElement("style");


cartStyle.textContent = `

/* =====================================================
   PAGE
   ===================================================== */

html,
body {

    margin: 0;

    min-height: 100%;

}


body {

    min-height: 100vh;

    background:

        radial-gradient(
            circle at 15% 10%,
            rgba(185,155,89,.13),
            transparent 32%
        ),

        radial-gradient(
            circle at 85% 75%,
            rgba(218,194,137,.08),
            transparent 35%
        ),

        radial-gradient(
            circle at 50% 110%,
            rgba(185,155,89,.07),
            transparent 35%
        ),

        linear-gradient(
            135deg,
            #080807 0%,
            #14130f 42%,
            #0b0b09 100%
        );

    background-attachment: fixed;

    color: #f3e6c4;

    font-family:
        'Poppins',
        Arial,
        sans-serif;

}


/* =====================================================
   SUBTLE LUXURY LIGHT
   ===================================================== */

body::before {

    content: "";

    position: fixed;

    inset: 0;

    pointer-events: none;

    z-index: -1;

    background:

        radial-gradient(
            circle at 50% 0%,
            rgba(255,255,255,.035),
            transparent 35%
        );

}


/* =====================================================
   CART CONTAINER
   ===================================================== */

.cart-box {

    position: relative;

    width: min(
        920px,
        calc(100% - 40px)
    );

    margin: 65px auto;

    padding: 40px;

    box-sizing: border-box;

    border-radius: 30px;

    background:

        linear-gradient(
            145deg,
            rgba(39,38,34,.88),
            rgba(13,13,11,.82)
        );

    backdrop-filter:
        blur(28px);

    -webkit-backdrop-filter:
        blur(28px);

    border:
        1px solid
        rgba(218,194,137,.25);

    box-shadow:

        0 35px 100px
        rgba(0,0,0,.52),

        0 0 45px
        rgba(218,194,137,.055),

        inset 0 1px 0
        rgba(255,255,255,.08);

    overflow: hidden;

}


/* GOLD TOP LINE */

.cart-box::before {

    content: "";

    position: absolute;

    top: 0;

    left: 12%;

    right: 12%;

    height: 2px;

    background:

        linear-gradient(
            90deg,
            transparent,
            #b99b59,
            #f1d99e,
            #b99b59,
            transparent
        );

}


/* GOLD CORNER GLOW */

.cart-box::after {

    content: "";

    position: absolute;

    width: 180px;

    height: 180px;

    top: -100px;

    right: -80px;

    border-radius: 50%;

    background:
        rgba(218,194,137,.07);

    filter:
        blur(35px);

    pointer-events: none;

}


/* =====================================================
   CART HEADER
   ===================================================== */

.cart-box h2 {

    position: relative;

    margin: 0 0 35px;

    text-align: center;

    font-family:
        'Playfair Display',
        Georgia,
        serif;

    font-size:
        clamp(32px, 5vw, 48px);

    font-weight: 500;

    letter-spacing: .5px;

    color: #f3e6c4;

    text-shadow:
        0 5px 25px
        rgba(0,0,0,.35);

}


.cart-box h2::after {

    content: "";

    display: block;

    width: 65px;

    height: 2px;

    margin: 14px auto 0;

    background:

        linear-gradient(
            90deg,
            #b99b59,
            #f1d99e,
            #b99b59
        );

}


/* =====================================================
   CART ITEMS
   ===================================================== */

.cart-items {

    display: flex;

    flex-direction: column;

    gap: 15px;

}


/* =====================================================
   PRODUCT CARD
   ===================================================== */

.cart-product {

    position: relative;

    display: flex;

    align-items: center;

    gap: 18px;

    padding: 17px;

    border-radius: 20px;

    background:

        linear-gradient(
            135deg,
            rgba(255,255,255,.055),
            rgba(255,255,255,.018)
        );

    border:
        1px solid
        rgba(218,194,137,.14);

    box-shadow:
        inset 0 1px 0
        rgba(255,255,255,.035);

    transition:
        transform .35s ease,
        border-color .35s ease,
        box-shadow .35s ease;

}


.cart-product:hover {

    transform:
        translateY(-4px);

    border-color:
        rgba(218,194,137,.38);

    box-shadow:

        0 15px 35px
        rgba(0,0,0,.22),

        0 0 20px
        rgba(218,194,137,.045);

}


/* =====================================================
   PRODUCT IMAGE
   ===================================================== */

.cart-product-image {

    position: relative;

    flex-shrink: 0;

    width: 105px;

    height: 105px;

    overflow: hidden;

    border-radius: 17px;

    background:
        rgba(255,255,255,.035);

    border:
        1px solid
        rgba(218,194,137,.20);

}


.cart-product-image::after {

    content: "";

    position: absolute;

    inset: 0;

    background:
        linear-gradient(
            135deg,
            transparent 55%,
            rgba(255,255,255,.07)
        );

    pointer-events: none;

}


.cart-product-image img {

    width: 100%;

    height: 100%;

    display: block;

    object-fit: cover;

    transition:
        transform .6s ease;

}


.cart-product:hover
.cart-product-image img {

    transform:
        scale(1.08);

}


/* =====================================================
   NO IMAGE
   ===================================================== */

.no-image {

    width: 100%;

    height: 100%;

    display: flex;

    align-items: center;

    justify-content: center;

    color: #d8bd7b;

    font-size: 30px;

}


/* =====================================================
   PRODUCT INFORMATION
   ===================================================== */

.cart-product-info {

    flex: 1;

    min-width: 0;

}


.cart-product-info h3 {

    margin: 0 0 6px;

    overflow: hidden;

    text-overflow: ellipsis;

    white-space: nowrap;

    font-family:
        'Playfair Display',
        Georgia,
        serif;

    font-size: 20px;

    font-weight: 500;

    color: #f3e6c4;

}


.cart-product-price {

    margin: 0 0 13px;

    color:
        rgba(247,241,223,.55);

    font-size: 12px;

}


/* =====================================================
   QUANTITY
   ===================================================== */

.quantity-controls {

    display: inline-flex;

    align-items: center;

    gap: 9px;

    padding: 4px;

    border-radius: 30px;

    border:
        1px solid
        rgba(218,194,137,.15);

    background:
        rgba(0,0,0,.16);

}


.quantity-controls button {

    width: 29px;

    height: 29px;

    display: flex;

    align-items: center;

    justify-content: center;

    border: none;

    border-radius: 50%;

    background:
        rgba(218,194,137,.08);

    color: #f1d99e;

    font-size: 16px;

    cursor: pointer;

    transition:
        background .25s ease,
        transform .25s ease;

}


.quantity-controls button:hover {

    background:
        rgba(218,194,137,.20);

    transform:
        scale(1.08);

}


.quantity-controls span {

    min-width: 20px;

    text-align: center;

    color:
        rgba(247,241,223,.85);

    font-size: 12px;

}


/* =====================================================
   RIGHT SIDE
   ===================================================== */

.cart-product-right {

    min-width: 95px;

    align-self: stretch;

    display: flex;

    flex-direction: column;

    align-items: flex-end;

    justify-content: space-between;

}


.cart-product-right strong {

    color: #f1d99e;

    font-family:
        'Playfair Display',
        Georgia,
        serif;

    font-size: 18px;

    font-weight: 600;

}


/* =====================================================
   REMOVE BUTTON
   ===================================================== */

.remove-product {

    width: 31px;

    height: 31px;

    display: flex;

    align-items: center;

    justify-content: center;

    border-radius: 50%;

    border:
        1px solid
        rgba(218,194,137,.16);

    background:
        rgba(255,255,255,.025);

    color:
        rgba(247,241,223,.50);

    font-size: 18px;

    cursor: pointer;

    transition:
        all .3s ease;

}


.remove-product:hover {

    color: #f1d99e;

    border-color:
        rgba(218,194,137,.45);

    background:
        rgba(218,194,137,.10);

    transform:
        rotate(90deg);

}


/* =====================================================
   TOTAL
   ===================================================== */

.cart-total {

    display: flex;

    align-items: center;

    justify-content: space-between;

    margin: 30px 0 0;

    padding: 25px 5px 0;

    border-top:
        1px solid
        rgba(218,194,137,.15);

    color:
        rgba(247,241,223,.68);

    font-family:
        'Poppins',
        sans-serif;

    font-size: 15px;

    font-weight: 400;

}


.cart-total strong {

    color: #f1d99e;

    font-family:
        'Playfair Display',
        Georgia,
        serif;

    font-size: 28px;

}


/* =====================================================
   CART ACTIONS
   ===================================================== */

.cart-actions {

    display: flex;

    gap: 12px;

    margin-top: 25px;

}


.clear-cart-btn,
.checkout-btn {

    flex: 1;

    min-height: 48px;

    padding: 12px 20px;

    border-radius: 14px;

    font-family:
        'Poppins',
        sans-serif;

    font-size: 12px;

    font-weight: 600;

    cursor: pointer;

    transition:
        transform .3s ease,
        box-shadow .3s ease,
        background .3s ease;

}


.clear-cart-btn {

    border:
        1px solid
        rgba(218,194,137,.20);

    background:
        rgba(255,255,255,.035);

    color:
        rgba(247,241,223,.65);

}


.clear-cart-btn:hover {

    transform:
        translateY(-3px);

    color: #f1d99e;

    background:
        rgba(218,194,137,.08);

    border-color:
        rgba(218,194,137,.40);

}


.checkout-link {

    flex: 1;

    text-decoration: none;

}


.checkout-btn {

    width: 100%;

    border:
        1px solid
        rgba(218,194,137,.45);

    background:

        linear-gradient(
            135deg,
            #a9864a,
            #f1d99e,
            #c7a963
        );

    color: #241f15;

    box-shadow:
        0 10px 25px
        rgba(218,194,137,.10);

}


.checkout-btn:hover {

    transform:
        translateY(-3px);

    box-shadow:
        0 15px 35px
        rgba(218,194,137,.22);

}


/* =====================================================
   EMPTY CART
   ===================================================== */

.empty-cart {

    padding: 75px 25px;

    text-align: center;

    border-radius: 22px;

    border:
        1px solid
        rgba(218,194,137,.14);

    background:
        rgba(255,255,255,.022);

}


.empty-cart-icon {

    margin-bottom: 18px;

    font-size: 48px;

    filter:
        drop-shadow(
            0 0 18px
            rgba(218,194,137,.20)
        );

}


.empty-cart h3 {

    margin: 0 0 10px;

    color: #f3e6c4;

    font-family:
        'Playfair Display',
        Georgia,
        serif;

    font-size: 28px;

    font-weight: 500;

}


.empty-cart p {

    max-width: 400px;

    margin: 0 auto 25px;

    color:
        rgba(247,241,223,.52);

    font-size: 12px;

    line-height: 1.8;

}


.continue-shopping {

    display: inline-block;

    padding: 12px 23px;

    border-radius: 30px;

    background:

        linear-gradient(
            135deg,
            #b99b59,
            #f1d99e
        );

    color: #241f15;

    text-decoration: none;

    font-size: 11px;

    font-weight: 600;

    transition:
        transform .3s ease,
        box-shadow .3s ease;

}


.continue-shopping:hover {

    transform:
        translateY(-3px);

    box-shadow:
        0 12px 30px
        rgba(218,194,137,.20);

}


/* =====================================================
   FLOATING CART ICON
   ===================================================== */

.cart-icon {

    position: fixed;

    right: 28px;

    bottom: 28px;

    width: 62px;

    height: 62px;

    display: flex;

    align-items: center;

    justify-content: center;

    border:
        1px solid
        rgba(218,194,137,.45);

    border-radius: 50%;

    background:

        linear-gradient(
            135deg,
            #b99b59,
            #f1d99e
        );

    color: #241f15;

    font-size: 22px;

    cursor: pointer;

    z-index: 9999;

    box-shadow:

        0 12px 35px
        rgba(0,0,0,.45),

        0 0 30px
        rgba(218,194,137,.13);

    transition:
        transform .3s ease,
        box-shadow .3s ease;

}


.cart-icon:hover {

    transform:
        scale(1.10)
        translateY(-3px);

    box-shadow:

        0 18px 45px
        rgba(0,0,0,.50),

        0 0 40px
        rgba(218,194,137,.22);

}


/* =====================================================
   CART COUNT
   ===================================================== */

.cart-count {

    position: absolute;

    top: -4px;

    right: -4px;

    min-width: 22px;

    height: 22px;

    padding: 0 5px;

    display: flex;

    align-items: center;

    justify-content: center;

    box-sizing: border-box;

    border-radius: 50%;

    background: #252117;

    border:
        1px solid
        #dac289;

    color: #f1d99e;

    font-size: 9px;

    font-weight: 600;

}


/* =====================================================
   NOTIFICATION
   ===================================================== */

#cartNotification {

    position: fixed;

    top: 25px;

    right: 25px;

    z-index: 99999;

    max-width:
        calc(100vw - 50px);

    padding: 13px 20px;

    border-radius: 14px;

    background:
        rgba(25,24,21,.96);

    border:
        1px solid
        rgba(218,194,137,.30);

    color: #f1d99e;

    font-size: 12px;

    box-shadow:
        0 15px 40px
        rgba(0,0,0,.45);

    backdrop-filter:
        blur(18px);

    opacity: 0;

    transform:
        translateY(-15px);

    pointer-events: none;

    transition:
        opacity .3s ease,
        transform .3s ease;

}


#cartNotification.show {

    opacity: 1;

    transform:
        translateY(0);

}


/* =====================================================
   MOBILE
   ===================================================== */

@media (max-width: 700px) {

    .cart-box {

        width:
            calc(100% - 24px);

        margin:
            30px auto;

        padding: 25px 18px;

        border-radius: 23px;

    }


    .cart-product {

        gap: 11px;

        padding: 12px;

    }


    .cart-product-image {

        width: 72px;

        height: 72px;

    }


    .cart-product-info h3 {

        font-size: 15px;

    }


    .cart-product-price {

        font-size: 11px;

    }


    .cart-product-right {

        min-width: 65px;

    }


    .cart-product-right strong {

        font-size: 13px;

    }


    .cart-actions {

        flex-direction: column;

    }


    .cart-total strong {

        font-size: 23px;

    }


    .cart-icon {

        width: 55px;

        height: 55px;

        right: 15px;

        bottom: 15px;

    }

}


/* =====================================================
   VERY SMALL SCREEN
   ===================================================== */

@media (max-width: 420px) {

    .cart-product-image {

        width: 58px;

        height: 58px;

    }


    .cart-product {

        gap: 8px;

    }


    .cart-product-info h3 {

        font-size: 13px;

    }


    .cart-product-right {

        min-width: 52px;

    }


    .cart-product-right strong {

        font-size: 11px;

    }

}

`;


document.head.appendChild(cartStyle);