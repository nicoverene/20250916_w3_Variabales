//Global variables
let posX, posY, d; 
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(400, 400);

  posX = width/2;
  posY = height/2;
  d = 100;
}

function draw() {
background(222,90,22,35);
rectMode(CENTER);
stroke(255,0,0);
strokeWeight(3);
fill(22,222,211,0); 
circle(posX,posY,d);
fill(128,0,128,0);
noStroke();
circle(posX,posY,d);
stroke(255,255,0);
strokeWeight(5);
noFill();
rect(posX,posY,d/4);

  circle(posX, posY, d);
  circle(posX, posY, d/2);
  //posX = posX + 1; (long way)
posX+=1; //short way
//posY+=1;
} 