
// TODO: There is a bug. You can overwrite slots that already has a symbol.
export function TicTacToeBoard(){

    let curentTurn = true;
    let __board = [
        ['.','.','.'],
        ['.','.','.'],
        ['.','.','.'],
    ]
    const getCurrentUser = () => {
        if (curentTurn) return 'x';
        return 'o';
    }
    const getBoard = () => __board;
    const updateBoard = (index) => {

        let symbol = 'o';
        if(curentTurn){
            symbol = 'x';
        }

        if(index == 0){__board[0][0] = symbol;};
        if(index == 1){__board[0][1] = symbol;};
        if(index == 2){__board[0][2] = symbol;};
        
        if(index == 3){__board[1][0] = symbol;};
        if(index == 4){__board[1][1] = symbol;};
        if(index == 5){__board[1][2] = symbol;};
        
        if(index == 6){__board[2][0] = symbol;};
        if(index == 7){__board[2][1] = symbol;};
        if(index == 8){__board[2][2] = symbol;};
        curentTurn = !curentTurn;
    }
    const check = (symbol) => {
        let checkRows = __board.some((row) => row.every((value) => value == symbol) );
        let checkColumns = [0, 1, 2].some((column) => __board.every((row) => row[column] == symbol));
        let checkDiagonals = [__board[0][0], __board[1][1], __board[2][2]].every(cell => cell === symbol) || [__board[0][2], __board[1][1], __board[2][0]].every(cell => cell === symbol);
        return checkRows || checkColumns || checkDiagonals;
    }

    const resetBoard = () => {
            __board = [
            ['.','.','.'],
            ['.','.','.'],
            ['.','.','.'],
        ]
    }

    return { check, getBoard, updateBoard, getCurrentUser, resetBoard };
}

