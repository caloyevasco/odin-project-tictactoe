import { TicTacToeBoard } from "./src/board.js";
import { resetButton } from "./src/resetButton.js"

function TTT(boardObject){

    let boardProvider = boardObject;
    let TTTRoot = document.createElement('div');
    let gameFinished = false;

    const tileClicked = (index) => {
        boardProvider.updateBoard(index); 
    }

    const __createTile = (index) => {
        const tileAssignedIndex = index;
        let tempTile = document.createElement('button');
        tempTile.style.width = "50px";
        tempTile.style.height = "50px";

        tempTile.addEventListener('click', () => {
            if (!gameFinished){
                let currentUser = boardProvider.getCurrentUser();
                boardProvider.updateBoard(tileAssignedIndex);
                tempTile.innerText = currentUser
                if(boardProvider.check(currentUser)){
                    gameFinished = true
                    console.log('Game Finished')
                    console.log(`Player ${currentUser} Won!`)
                    alert(`Player ${currentUser} Won!`)
                }   
            }
        });

        return tempTile;
    }

    const __createBoard = (tiles=9) => {
        let arrayOfBoardElements = [];
        for(let i = 0; i<tiles; i++){
            console.log(`creating tile ${i}`)
            let tempTile = __createTile(i);
            arrayOfBoardElements.push(tempTile);
        }
        return arrayOfBoardElements;
    }

    const reset = () => {
        gameFinished = false
        boardProvider.resetBoard();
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
        console.log(boardValues)
        return TTTRoot;
    } 
    return { get, reset }
}

const htmlRoot = document.getElementById('root')
const boardProvider = TicTacToeBoard();
const board = TTT(boardProvider);
const resetGame = resetButton('reset');

const renderApp = () => {
    board.reset();
    resetGame.wrap(renderApp);
    htmlRoot.appendChild(resetGame.element)
    htmlRoot.appendChild(board.get());
}
renderApp();