let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnO = true; //ye value agr true hai O ayega agr false hai X ayega

let winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

//we will do add event listener to each box
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO === true){   //playerO
            box.innerText = "O";
            turnO = false;
        }
        else{                 //playerX
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;  //so that on double click x doesnot change to o and viceversa

        checkWinner();
    })
})
const disableBoxes = () => {     //if winner found disable all buttons
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () => {     //if new game restart or enable all buttons
    for(let box of boxes){
        box.disabled = false;
        box.innerText = ""
    }
}
const showWinner = (winner) =>{
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner = () =>{
    for(let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                showWinner(pos1);
            }
        }
    }
}


newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);