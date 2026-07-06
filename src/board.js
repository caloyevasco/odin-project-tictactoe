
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

        if(index == 1){__board[0][0] = symbol;};
        if(index == 2){__board[0][1] = symbol;};
        if(index == 3){__board[0][2] = symbol;};
        
        if(index == 4){__board[1][0] = symbol;};
        if(index == 5){__board[1][1] = symbol;};
        if(index == 6){__board[1][2] = symbol;};
        
        if(index == 7){__board[2][0] = symbol;};
        if(index == 8){__board[2][1] = symbol;};
        if(index == 9){__board[2][2] = symbol;};
        curentTurn = !curentTurn;
    }
    const check = (symbol) => {
        
        if (JSON.stringify(__board) == JSON.stringify([
            [symbol,symbol,symbol],
            ['.','.','.'],
            ['.','.','.'],
        ]) || JSON.stringify(__board) == JSON.stringify([
            ['.','.','.'],
            [symbol,symbol,symbol],
            ['.','.','.'],
        ]) || JSON.stringify(__board) === JSON.stringify([
            ['.','.','.'],
            ['.','.','.'],
            [symbol,symbol,symbol],
        ]) || JSON.stringify(__board) === JSON.stringify([
            [symbol,'.','.'],
            ['.',symbol,'.'],
            ['.','.',symbol],
        ]) || JSON.stringify(__board) === JSON.stringify([
            ['.','.',symbol],
            ['.',symbol,'.'],
            [symbol,'.','.'],
        ]) || JSON.stringify(__board) === JSON.stringify([
            [symbol,'.','.'],
            [symbol,'.','.'],
            [symbol,'.','.'],
        ]) || JSON.stringify(__board) === JSON.stringify([
            ['.',symbol,'.'],
            ['.',symbol,'.'],
            ['.',symbol,'.'],
        ])|| JSON.stringify(__board) === JSON.stringify([
            ['.','.',symbol],
            ['.','.',symbol],
            ['.','.',symbol],
        ])
        ){
            return true;
        } else {
            return false;
        };
    }
    return { check, getBoard, updateBoard, getCurrentUser};
}

