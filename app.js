let gameSequence=[];
let userSequence=[];
let boxButtons=["box1","box2","box3","box4"];
let gameStarted=false;
let level =0;

document.addEventListener( "keypress",function(){
    if(gameStarted==false){
        levelUp();
        
        gameStarted=true
       
    }
})

// this happens after every level.The simulation of the game .
function levelUp(){
    userSequence=[];
    // this part just does the level up part in the screen at the top after heading.
    level++;
 let currLevel=document.querySelector("p");
currLevel.innerText=`Level ${level}`;

// selects a random box and flashes it .
let randIndex=Math.floor(Math.random()*3);

let randBox=boxButtons[randIndex];
gameSequence.push(randBox);//putting the game selected box in the  array to check later.

console.log(`game :${gameSequence}`);


 let flashBox=document.querySelector(`.${randBox}`);

 flash(flashBox);





}


// this is just to make a box flash
function flash(box){
box.classList.add("flash");
setTimeout(function () { box.classList.remove("flash")},250);
}

// for matching each and every gameSequence and userSequence
function checkBox(index){
    
    if(gameSequence[index]===userSequence[index]){
        if(userSequence.length==gameSequence.length){

            setTimeout( levelUp, 1000);
        console.log("success");
        }
    }
    else{
        let endScore=document.querySelector(".scoreCounter");
        endScore.innerHTML=`<p>Game Over !!!!</p>
        <p> Score ${level}</p>
        <p>Press any key to restart</p>`;
        let bg=document.querySelector("body");
        bg.classList.add("redBg");
        setTimeout(function(){
            bg.classList.remove("redBg")
        },1000)
        reset();

    }
}




function userInput(){
    flash(this);
   let userBox= this.getAttribute("id");
    userSequence.push(userBox);
    console.log(` user :${userSequence}`);
    checkBox(userSequence.length-1);
}



let allBoxes=document.querySelectorAll(".box");
for( box of allBoxes){
    box.addEventListener("click",userInput);
   
    
}


function reset(){
    gameStarted =false;
    gameSequence=[];
    userSequence=[];
    level=0;
   
}