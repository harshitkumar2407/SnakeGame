
const board = document.querySelector('.board');
const modal = document.querySelector(".modal")
const startButton =document.querySelector(".btn-start")
const restartButton =document.querySelector(".btn-restart")
const startGameModal = document.querySelector(".start-game")
const gameOverModal = document.querySelector(".game-over")
const blockHeight =50;
const blockwidth = 50;
const cols =Math.floor(board.clientWidth /blockwidth);
const rows =Math.floor(board.clientHeight /blockwidth);
const HighScoreElement =document.querySelector("#high-score")
const scoreElement =document.querySelector("#score")
const timeElement = document.querySelector("#Time")

let intervalID = null;
let timerIntervalId =null;
let speed =250;

let HighScore =localStorage.getItem("highScore")||0;
let score =0;
let time =`00-00`;

HighScoreElement.innerHTML= HighScore
// timeElement.innerHTML

const blocks=[];
let food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
let snake =[
    {x:1,y:3},
    {x:1,y:4},
    // {x:1,y:5}
]

let direction = 'down'

// MAKE THE MATRIX OF THE BOARD
for(let row = 0; row < rows; row++){
    for(let col =0;col <cols;col++){
        const block = document.createElement('div');
        block.classList.add("block")
        board.appendChild(block);
        // block.innerText =`${row}-${col}`;
        blocks[`${row}-${col}`]=block;
        
    }
}

console.log("hello");
// ADD FOOD AND SNAKE
function ren(params) {
    blocks[`${food.x}-${food.y}`].classList.add("food")
    snake.forEach(seg =>{
        blocks[`${seg.x}-${seg.y}` ].classList.add("fill")
    })
}
// SNAKE MOVEMENT
function SnakeMovement() {
let head =null
// DIRESCTION & MOVE FORWORD
    if(direction ==="left"){
        head = {x: snake[0].x,y: snake[0].y - 1}
    }else if(direction ==="right"){
        head = {x: snake[0].x,y: snake[0].y + 1}
    }else if(direction ==="up"){
        head = {x: snake[0].x - 1,y: snake[0].y}
    }else if(direction ==="down"){
        head = {x: snake[0].x + 1,y: snake[0].y}
    }
// GAME OVER
    if(head.x<0|| head.x>= rows||head.y<0||head.y>=cols){
        clearInterval(intervalID)
        modal.style.display ="flex"
        startGameModal.style.display="none"
        gameOverModal.style.display="flex"
        return;
    }
// FOOD EATEN
    if(head.x==food.x && head.y== food.y){
         blocks[`${food.x}-${food.y}`].classList.remove("food")
         food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
         blocks[`${food.x}-${food.y}`].classList.add("food")
         snake.unshift(head)
        //  speed -= 20F

         score += 10
        //  scoreElement.innerText = score
        timeElement.innerHTML =time
         if(HighScore < score){
            HighScore =score
            HighScoreElement.innerText = HighScore
            localStorage.setItem("highScore",HighScore.toString())
         }
    }
    // REMOVE FILL
    snake.forEach(seg =>{
        blocks[`${seg.x}-${seg.y}` ].classList.remove("fill")
    })
    snake.unshift(head)
    snake.pop()
    ren()
}
//  INPUT OF DIRECTION
addEventListener("keydown",(event)=>{
    console.log(event.key);
    if(event.key=="ArrowUp"){
        direction = "up"
    }else
    if(event.key=="ArrowRight"){
        direction = "right"
    }else
    if(event.key=="ArrowDown"){
        direction = "down"
    }else
    if(event.key=="ArrowLeft"){
        direction = "left"
    }
    
})
// START THE GAME
startButton.addEventListener("click",()=>{
    modal.style.display = "none"
    intervalID = setInterval(()=>{SnakeMovement()},speed)
    timerIntervalId = setInterval(()=>{
        let[min,sec]=time.split("-").map(Number)

        if (sec==59) {
            min+=1
            sec=0
        }else{
            sec+=1
        }
        // time=`${min}-${sec}`
        time=`${String(min).padStart(2,"0")}-${String(sec).padStart(2,"0")}`
        timeElement.innerText =time
    },1000)
})

// RESTART THE GAME
restartButton.addEventListener("click",restartGame)
function restartGame() {
    
    blocks[`${food.x}-${food.y}`].classList.remove("food")
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })
    
    score = 0
    time=`00-00`
    direction ="down"

    scoreElement.innerText =score
    timeElement.innerText =time
    HighScoreElement.innerText =HighScore
    modal.style.display = "none"
    food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
    snake = [{x:1,y:3}]
    intervalID= setInterval(()=>{
        SnakeMovement()
    },speed)
}