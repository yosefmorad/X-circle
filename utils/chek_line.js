import createBoard from '../board/create_board.js';
export default function checkLine(board){
    if(board[0][0] === board[1][1] && board[1][1] === board[2][2] &&  board[2][2] !== " "|| board[0][2]===board[1][1] && board[1][1]===board[2][0] && board[2][0]!== " " ||
        board[0][1] === board[1][1]  && board[1][1]===board[2][1] && board[2][1]!==" " ||  board[0][2] === board[1][2] && board[1][2] ===board[2][2] && board[2][2] !== " " ||
            board[0][0] === board[1][0]  && board[1][0]===board[2][0] && board[2][0]!==" "){
        return true}
    for(let i = 0 ;i < 3; i++){
            if(board[i][0]===board[i][1]&& board[i][1]===board[i][2] && board[i][2] !== " " || board[i][0]===board[i][0]&& board[i][0]===board[i][0] && board[i][0] !== " "){
                return true
            }
                  
       

return false
    }}
    
    
let b = createBoard() 
b[0][0]= "v"
b[0][1]="v"

console.log(b);
console.table(b);


console.log(checkLine(b));


























