const boxes = document.querySelectorAll('.box')
const reset = document.getElementById('reset')
const newGame = document.getElementById('new-game');
const winnerMsg = document.getElementById('winner-msg');
let moves=0;

let turnO = true;
const winPattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box) =>{
    box.addEventListener('click',()=>{
        if(turnO)
        {
            box.textContent="O";
            turnO=false;
        }
        else
        {
            box.textContent="X";
            turnO=true;
        }
        box.disabled=true
        moves++;
        checkWinner();
    });
});
function showWinner(winner) 
{
    winnerMsg.textContent = ` Player ${winner} has won!`;
    reset.style.display = "none";
    newGame.style.display = "inline";
}
function disableAllBoxes()
{
    boxes.forEach(box => box.disabled=true)
}
function checkWinner()
{
    for (let pattern of winPattern)
    {
        let a=boxes[pattern[0]].textContent;
        let b=boxes[pattern[1]].textContent;
        let c= boxes[pattern[2]].textContent;
        if(a!="" && b!="" && c!="")
        {
            if(a==b && b==c)
            {
                console.log("winner",a);
                showWinner(a);
                disableAllBoxes();
                return;
           }
        }
    }
    if (moves === 9)
    {
        showDraw();
        disableAllBoxes();
    }
}
function showDraw()
{
    winnerMsg.textContent = "It's a Draw!";
    reset.style.display = "none";
    newGame.style.display = "inline";
}
reset.addEventListener('click',()=>
{
    boxes.forEach((box) =>
    {
        box.textContent = "";
        box.disabled = false;
    });
    turnO = true;
    moves = 0;
    winnerMsg.textContent = "";
})

newGame.addEventListener('click', () => {
    boxes.forEach((box) => 
    {
        box.textContent = "";
        box.disabled = false;
    });
    turnO = true;
    moves = 0;
    winnerMsg.textContent = "";
    newGame.style.display = "none";
    reset.style.display = "inline";
});
