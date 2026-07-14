const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

let board = ["","","","","","","","",""];

const winPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

cells.forEach(cell => {
    cell.addEventListener("click",cellClicked);
});

function cellClicked(){

    const index = this.dataset.index;

    if(board[index] != "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;
    this.innerHTML = currentPlayer;

    checkWinner();

}

function checkWinner(){

    let winner = false;

    for(let pattern of winPatterns){

        let a = board[pattern[0]];
        let b = board[pattern[1]];
        let c = board[pattern[2]];

        if(a=="" || b=="" || c==""){
            continue;
        }

        if(a==b && b==c){

            winner = true;
            break;

        }

    }

    if(winner){

        statusText.innerHTML = "Player " + currentPlayer + " Wins!";
        gameActive = false;
        return;

    }

    if(!board.includes("")){

        statusText.innerHTML = "Game Draw!";
        gameActive = false;
        return;

    }

    currentPlayer = currentPlayer=="X" ? "O" : "X";

    statusText.innerHTML = "Player " + currentPlayer + "'s Turn";

}

function restartGame(){

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    statusText.innerHTML = "Player X's Turn";

    cells.forEach(cell => {

        cell.innerHTML = "";

    });

}