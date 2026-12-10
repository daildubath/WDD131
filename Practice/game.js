// Set up game board, initialize characters

const character = {
    image: new Image(),
    x: 10,
    y: 450,
    velocityY: 0
}

let canvas = document.querySelector("canvas");
canvas.width = 800;
canvas.height = 500;

let context = canvas.getContext("2d"); // how you manipulate what is on the canvas


// put image on screen, and where it is placed
character.image.src = "geo.png";
character.image.onload = function() {
    context.drawImage(character.image, character.x, character.y, 50,  50)
}

let gravity = 0.7;


// Game Loop

setInterval(update, 30);

function update() {
    // reset game screen
    context.clearRect(0, 0, 800, 500);

    // redraw the character to a new position
    //update function ever 30 miliseconds
    character.velocityY += gravity;
    character.y = Math.min(character.y + character.velocityY, 450);
    context.drawImage(character.image, character.x, character.y, 50, 50);

}

//detect key press
document.addEventListener("keydown", (e) => {
    if (e.code == "Space") {
        //then jump
        character.velocityY = -10;
    }
})
//  Helper Functions

    // Detecting Button Presses

    // Detecting Collisions
