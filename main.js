const canvas = document.getElementById("window");
const ctx = canvas.getContext("2d");
let grid = [];

//Neighboring coordinate definitions
const DOWN = {x: 0, y: 1};
const RIGHTDOWN = {x: 1, y: 1}; 
const LEFTDOWN = {x: -1, y: 1}; 

class Cell {
	static size = 5;
  constructor(x, y, type, grid) {
  	this.x = x;
  	this.y = y;
	this.type = type;
	this.grid = grid;
	this.possibleMoves = [DOWN, RIGHTDOWN, LEFTDOWN]; //Movement options
  }

  draw() {

	ctx.fillStyle = "red";
   	ctx.fillRect(this.x*Cell.size,this.y*Cell.size, Cell.size,Cell.size);
  }
  updatePos() { //Check possible moves for next generation and execute change


	this.possibleMoves.forEach(move => { //Iterate through each movement option
		if(this.x+move.x < 0 || this.x+move.x > this.grid.length-1 ||
		   this.y+move.y < 0 || this.y+move.y > this.grid[0].length-1) { //Out of bounds handling
			return;
		}
		let next = this.grid[this.x+move.x][this.y+move.y]; 
		if(next.type === null && this.type === 1) { //Valid move

			next.type = 1;
			this.type = null;


		 }

	})

  } 
}

//Initialize loop 
grid = createGrid(); 
requestAnimationFrame(updateGrid);



let mouseDown; 
let mouseX;
let mouseY;
canvas.addEventListener('mousemove', mouseMove);
canvas.addEventListener('mousedown', mouseClick);
canvas.addEventListener('mouseup', function() {console.log(0); clearInterval(mouseDown);});




/*------------------------------------------------------------------------------------

				 Functions

--------------------------------------------------------------------------------------*/



function mouseMove(event) {

	mouseX = Math.floor(event.offsetX/Cell.size);
	mouseY = Math.floor(event.offsetY/Cell.size);

}
function mouseClick(event) {

		mouseDown = setInterval(function() {
			grid[mouseX][mouseY].type = 1;
		});
}


function createGrid() {


	for(let i = 0; i < canvas.width/Cell.size; i++) {

		grid[i] = [];
		for(let j = 0; j < canvas.height/Cell.size; j++) {

			grid[i][j] = new Cell(i, j, null, grid);

		}
	}
	return grid;
}

function updateGrid() { //Loop function

	ctx.fillStyle = "white";
	ctx.fillRect(0,0, grid.length*Cell.size, grid[0].length*Cell.size); //Clear prior canvas

	grid.forEach(col => {
		for(let i = col.length-1; i >= 0; i--) {

			let cell = col[i];	

			if(cell.type === 1) {
				cell.draw();
				cell.updatePos(); //update for next generation
			}
		}
	})
	
	requestAnimationFrame(updateGrid);

}
