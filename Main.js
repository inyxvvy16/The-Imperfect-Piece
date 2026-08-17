/* ==========================================
   MAIN JAVASCRIPT
========================================== */


/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");


if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navMenu.classList.toggle("active");

    });

}



/* ==========================================
   CLOSE MENU AFTER CLICK
========================================== */

const navLinks = document.querySelectorAll("nav ul li a");


navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("active");

    });

});



/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


    anchor.addEventListener("click",function(e){

        const target=document.querySelector(this.getAttribute("href"));


        if(target){

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        }


    });


});



/* ==========================================
   NAVBAR SCROLL EFFECT
========================================== */

window.addEventListener("scroll",()=>{


    const navbar=document.querySelector("nav");


    if(navbar){

        if(window.scrollY > 50){

            navbar.classList.add("scrolled");

        }
        else{

            navbar.classList.remove("scrolled");

        }

    }


});



/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn=document.querySelector(".top-btn");


if(topBtn){


    window.addEventListener("scroll",()=>{


        if(window.scrollY > 400){

            topBtn.style.display="block";

        }
        else{

            topBtn.style.display="none";

        }


    });



    topBtn.addEventListener("click",()=>{


        window.scrollTo({

            top:0,
            behavior:"smooth"

        });


    });


}



/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */


const revealElements=document.querySelectorAll(
".card, .product-card, .gallery-item, .review-card"
);



function reveal(){


    revealElements.forEach(element=>{


        const windowHeight=window.innerHeight;

        const elementTop=element.getBoundingClientRect().top;


        if(elementTop < windowHeight - 100){


            element.classList.add("show");


        }


    });


}


window.addEventListener("scroll",reveal);

reveal();



/* ==========================================
   CURRENT YEAR FOOTER
========================================== */


const year=document.querySelector("#year");


if(year){

    year.textContent=new Date().getFullYear();

}



/* ==========================================
   WELCOME MESSAGE
========================================== */


window.addEventListener("load",()=>{


    console.log(
    "Welcome to the Cozy Luxury Store 🤎"
    );


});


/* ==========================================
   MOUSE PARALLAX EFFECT
========================================== */


document.addEventListener(
"mousemove",
(e)=>{


    const video =
    document.querySelector(".video-bg");


    if(video){


        let x =
        (window.innerWidth/2 - e.clientX)/80;


        let y =
        (window.innerHeight/2 - e.clientY)/80;



        video.style.transform =
        `translate(${x}px,${y}px)`;


    }


});


/* ==========================================
   CUSTOM CURSOR
========================================== */


const cursor =
document.querySelector(".cursor");


document.addEventListener(
"mousemove",
(e)=>{


    if(cursor){


        cursor.style.left =
        e.clientX+"px";


        cursor.style.top =
        e.clientY+"px";


    }


});





/* ==========================================
   SCROLL PROGRESS
========================================== */


window.addEventListener(
"scroll",
()=>{


    const scroll =
    document.documentElement.scrollTop;


    const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;



    const progress =
    (scroll / height) * 100;



    const bar =
    document.querySelector(
    ".scroll-progress"
    );



    if(bar){

        bar.style.width =
        progress+"%";

    }


});





/* ==========================================
   SPARKLE MOUSE EFFECT
========================================== */


document.addEventListener(
"mousemove",
(e)=>{


    let sparkle =
    document.createElement("div");


    sparkle.className="sparkle";


    sparkle.style.left =
    e.clientX+"px";


    sparkle.style.top =
    e.clientY+"px";


    document.body.appendChild(sparkle);



    setTimeout(()=>{


        sparkle.remove();


    },2000);


});



/* ==========================================
   FAQ ACCORDION
========================================== */


document.querySelectorAll(
".faq-item button"
)
.forEach(button=>{


button.addEventListener(
"click",
()=>{


button.parentElement
.classList.toggle(
"active"
);


});


});