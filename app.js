let gameSeq=[];
let userSeq=[];

let btns =["red","yellow","green","purple"];

let started=false;
let level=0;

let highscore=0;

let h2=document.querySelector("h2")

//to start the game by pressing any key 
document.addEventListener("keypress",function (){
    if(started== false){
        console.log("Game started");
        started=true;                      //once the game start the start value became true and the loop stops

        levelup();
    }
});

function levelup() {
    userSeq = [];
    level++;
    h2.innerText=`Level ${level} | High Score : Level ${highscore}`;                              //h2 text change to level 
    
    let randIndx = Math.floor(Math.random()*4);               //getting a random index number from 0-4
    let randColor = btns [randIndx];                          //this line picks a random color from the array 
    let randbtn = document.querySelector(`.${randColor}`);    //this line is use to access, It selects the button/div that has class "green" in your HTML
    gameSeq.push(randColor);                                  // after random color is generated the color is pushed to gameSeq array
    console.log(gameSeq);
    gameFlash(randbtn); 
} 

//game is flashing any button
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

//user flash when a user clicking on any button
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

//to check the userSeq and gameSeq
function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelup,1000)
        }
    }else {
        if(level > highscore){
            highscore=level;
        }

        h2.innerHTML =`Game over! Your Score was <b>Level ${level}</b> <br>
        High Score:<b>Level ${highscore}</b> <br>
        Press any key to start the game.`;
        console.log("Game over")
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor="white";
        },250);
        reset();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");    //getting the id value of the button pressed
    userSeq.push(userColor);               // storing the id value in userSeq

    checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn")
for(btn of allbtns){
    btn.addEventListener("click",btnPress)
}

// reset the game
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

}