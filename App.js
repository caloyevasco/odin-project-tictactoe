import { TicTacToeBoard } from "./src/board.js";

function TTT(boardObject){

    let boardProvider = boardObject;
    let TTTRoot = document.createElement('div');
    let gameFinished = false;

    const tileClicked = (index) => {
        boardProvider.updateBoard(index); 
    }

    const __createTile = (index) => {
        let tempTile = document.createElement('button');
        tempTile.style.width = "50px";
        tempTile.style.height = "50px";
        tempTile.addEventListener('click', () => {
            let currentUser = boardProvider.getCurrentUser();
            console.log(boardProvider.check());
            if(gameFinished == false){
                boardProvider.updateBoard(index+1);
                tempTile.innerText = currentUser
            }
            if(boardProvider.check()){
                gameFinished = true;
                console.log('game finished.')
            }
        });
        return tempTile;
    }

    const __createBoard = (tiles=9) => {
        let arrayOfBoardElements = [];
        for(let i = 0; i<tiles; i++){
            let tempTile = __createTile(i);
            arrayOfBoardElements.push(tempTile);
        }
        return arrayOfBoardElements;
    }

    const get = () => {
        TTTRoot.innerHTML = '';
       TTTRoot.style.cssText = `
            display: inline-grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 5px;
        `;
        let boardValues = __createBoard(9);
        for(let node in boardValues){
            TTTRoot.appendChild(boardValues[node]);
        }
        TTTRoot.appendChild(boardValues[1]);
        return TTTRoot;
    } 

    return {get}

}


const htmlRoot = document.getElementById('root')
const boardProvider = TicTacToeBoard();
const board = TTT(boardProvider);

htmlRoot.appendChild(board.get())