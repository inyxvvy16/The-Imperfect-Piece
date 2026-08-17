/* ==========================================
   CUSTOMER REVIEWS ⭐
========================================== */


let reviews =
JSON.parse(
localStorage.getItem("reviews")
)
|| [];



const reviewForm =
document.querySelector(
"#review-form"
);



const reviewContainer =
document.querySelector(
"#customer-reviews"
);



function displayReviews(){


if(!reviewContainer)
return;



reviewContainer.innerHTML="";



reviews.forEach(review=>{


let box =
document.createElement("div");


box.className =
"review-card";


box.innerHTML=`

<h3>
${review.name}
</h3>


<p>
${review.message}
</p>


<div>
${"★".repeat(review.rating)}
</div>


${
review.image 
?
`<img src="${review.image}" class="review-photo">`
:
""
}

`;


`;



reviewContainer.appendChild(box);


});


}



if(reviewForm){


reviewForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();


let newReview={

name:
document.querySelector("#review-name").value,

message:
document.querySelector("#review-message").value,

rating:
Number(
document.querySelector("#review-rating").value
),

image:""

};



reviews.push(newReview);



localStorage.setItem(

"reviews",

JSON.stringify(reviews)

);



reviewForm.reset();


displayReviews();



});


}



displayReviews();