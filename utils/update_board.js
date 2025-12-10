
import createBoard from '../board/create_board.js';
export default function updateBoard(board ,location ,value){
    
    board[location[0]][location[1]]= value
    return board

}

