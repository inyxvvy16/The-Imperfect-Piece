/* ==========================================
   GALLERY LIGHTBOX 📸
========================================== */


const galleryImages =
document.querySelectorAll(
".gallery-item img"
);


const lightbox =
document.querySelector(".lightbox");


const lightboxImage =
document.querySelector(
".lightbox-image"
);


const closeLightbox =
document.querySelector(
".lightbox-close"
);



galleryImages.forEach(image=>{


image.addEventListener(
"click",
()=>{


    lightboxImage.src =
    image.src;


    lightbox.classList.add(
    "active"
    );


});


});



closeLightbox.addEventListener(
"click",
()=>{


    lightbox.classList.remove(
    "active"
    );


});