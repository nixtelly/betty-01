var ballx = 300;
var bally = 300;
var ballSize = 40;
var score = 0;
var gameState = "begin";
var img, img1, img2;

function preload() {
  img = loadImage('https://nixtelly.github.io/betty-01/oceanbackground.png');
  img1 = loadImage('https://nixtelly.github.io/betty-01/bluegill.png');
  img2 = loadImage('https://nixtelly.github.io/betty-01/sharkboy.png');
}

function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize(20);
  imageMode(CENTER);
}

function draw() {
  background(220);

  if (gameState == "begin") {
    beginGame();
  } else if (gameState == "L1") {
    levelOne();
  } else if (gameState == "L2") {
    levelTwo();
  } else if (gameState == "L3") {
    levelThree();
  } else if (gameState == "Win") {
    win();
  }

  if (gameState != "begin" && gameState != "Win") {
    fill(0);
    textSize(20);
    text("Score: " + score, width / 2, 40);
  }
}

function moveBall() {
  ballx = random(ballSize, width - ballSize);
  bally = random(ballSize, height - ballSize);
}

function beginGame() {
  background(100, 150, 200);

  fill(255);
  textSize(30);
  text("Fish Ball Game", width / 2, height / 2 - 30);

  textSize(20);
  text("Click to begin", width / 2, height / 2 + 20);

  if (mouseIsPressed) {
    gameState = "L1";
  }
}

function levelOne() {
  image(img, width / 2, height / 2, width, height);

  fill(0);
  textSize(20);
  text("Level 1", width / 2, height - 20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize / 2) {
    moveBall();
    score = score + 1;
  }

  if (score >= 5) {
    gameState = "L2";
  }

  image(img1, ballx, bally, ballSize, ballSize);
}

function levelTwo() {
  background(180, 220, 180);

  fill(0);
  text("Level 2", width / 2, height - 20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize / 2) {
    moveBall();
    score = score + 1;
  }

  if (score >= 15) {
    gameState = "L3";
  }

  line(ballx, bally, mouseX, mouseY);

  fill(0, 0, 255);
  ellipse(ballx, bally, ballSize, ballSize);
}

function levelThree() {
  background(200, 100, 0);

  fill(0);
  text("Level 3", width / 2, height - 20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize / 2) {
    ballSize = max(5, ballSize - 5);
    moveBall();
    score = score + 1;
  }

  if (score >= 35) {
    gameState = "Win";
  }

  line(ballx, bally, mouseX, mouseY);

  fill(255, 255, 0);
  ellipse(ballx, bally, ballSize, ballSize);
}

function win() {
  background(50);

  fill(255);
  textSize(40);
  text("You Won!", width / 2, height / 2);

  textSize(20);
  text("Final Score: " + score, width / 2, height / 2 + 50);
  text("Click to play again", width / 2, height / 2 + 90);
}

function mousePressed() {
  if (gameState == "Win") {
    score = 0;
    ballSize = 40;
    moveBall();
    gameState = "begin";
  }
}
}
