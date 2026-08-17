/* ==========================================
   MUSIC JAVASCRIPT
========================================== */


/* ==========================================
   MUSIC ELEMENTS
========================================== */

const music = document.getElementById("background-music");
const musicBtn = document.querySelector(".music-btn");

let isPlaying = false;



/* ==========================================
   PLAY / PAUSE MUSIC
========================================== */

if(music && musicBtn){


    musicBtn.addEventListener("click",()=>{


        if(isPlaying){


            music.pause();

            musicBtn.innerHTML="🎵";

            isPlaying=false;


        }
        else{


            music.play();


            musicBtn.innerHTML="⏸";


            isPlaying=true;


        }


    });


}



/* ==========================================
   REMEMBER MUSIC STATE
========================================== */


window.addEventListener("beforeunload",()=>{


    if(music){


        localStorage.setItem(
            "musicTime",
            music.currentTime
        );


        localStorage.setItem(
            "musicPlaying",
            isPlaying
        );


    }


});



/* ==========================================
   RESTORE MUSIC POSITION
========================================== */


window.addEventListener("load",()=>{


    if(music){


        const savedTime =
        localStorage.getItem("musicTime");


        const savedState =
        localStorage.getItem("musicPlaying");



        if(savedTime){


            music.currentTime =
            savedTime;


        }



        if(savedState==="true"){


            music.play();

            musicBtn.innerHTML="⏸";

            isPlaying=true;


        }


    }


});



/* ==========================================
   MUSIC BUTTON ANIMATION
========================================== */


if(musicBtn){


    musicBtn.addEventListener(
    "mouseenter",
    ()=>{


        musicBtn.style.transform=
        "scale(1.15) rotate(10deg)";


    });



    musicBtn.addEventListener(
    "mouseleave",
    ()=>{


        musicBtn.style.transform=
        "scale(1)";


    });



}



/* ==========================================
   MUSIC ENDED RESET
========================================== */


if(music){


    music.addEventListener(
    "ended",
    ()=>{


        isPlaying=false;


        if(musicBtn){

            musicBtn.innerHTML="🎵";

        }


    });


}