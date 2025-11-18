let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-button");
let newgame = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");


let trun = true; // playerx , playerO

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]

const resetgame = () =>{
    trun = true;
    anablebtn();
    msgcontainer.classList.add("hide");

}

boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
        console.log("Button was clicked");
            if(trun){
        box.innerText = "O";
        box.style.color = "blue";
        trun = false;
    }
    else{
        box.innerText = "X";
        trun = true;
    }
    box.disabled = true;
    checkwinner();
    })
})

const disablebtn = () =>{
  for(box of boxes){
    box.disabled = true;
  }
}
const anablebtn = () =>{
  for(box of boxes){
    box.disabled = false;
    box.innerText = "";
  }
}

 const winsound = document.querySelector("#win");
function playwin() {
 winsound.currentTime = 0;
 winsound.play();
}

const showWinner = (winner) =>{
  msg.innerText = ` Congratulations , winner is ${winner}`;
  msg.style.color = "green";
  playwin();
  msgcontainer.classList.remove("hide");
  disablebtn();
}


const checkwinner = () =>{
    for(let pattern of winpatterns){
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;
    
    if(pos1val != "" && pos2val != "" && pos3val != ""){
        if(pos1val === pos2val && pos2val === pos3val){
            console.log("winner ",pos1val);
            showWinner(pos1val);
        }
    }
  }
}

newgame.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);