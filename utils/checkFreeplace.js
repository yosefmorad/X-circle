import createBoard from '../board/create_board.js';
import board from '../board/create_board.js'
export default function checkFreePlace( board,location){
    
if (board[location[0]][location[1]] === " "){
    return true}
return false}


