

function setup() {
  createCanvas(800, 800);
  noStroke();
  angleMode(DEGREES);

  //Top Left BG
  push()
  fill(random(80,150));
  rect(0,0,400,400)
  pop()

  //Top Right BG
  push()
  fill(random(80,150));
  rect(400,0,400,400)
  pop()

  //Bottom Left BG
  push()
  fill(random(80,150));
  rect(0,400,400,400)
  pop()

  //Bottom Right BG
  push()
  fill(random(80,150));
  rect(400,400,400,400)
  pop()
}

function draw() {

  //Top Left
  push()
  fill(220)
  rect(56.25,-10,40,400)
  rect(172.5,-10,40,400)
  rect(288.75,-10,40,400)
  if (mouseIsPressed){
    if(mouseButton == LEFT){
      fill(mouseY-250)
      rotate
      rect(56.25,-10,40,400)
      rect(172.5,-10,40,400)
      rect(288.75,-10,40,400)
    }
  }
  pop()

  //Bottom Right
  push()
  fill(220)
  rect(400,496.25,800,40)
  rect(400,592.5,800,40)
  rect(400,688.75,800,40)
  if (mouseIsPressed){
    if(mouseButton == LEFT){
      fill(mouseX-500)
      rotate
      rect(400,496.25,800,40)
      rect(400,592.5,800,40)
      rect(400,688.75,800,40)
    }
  }
  pop()

  //Top Right
  push()
  if (mouseIsPressed){
    if(mouseButton == LEFT){
      fill(mouseY-400)
      rotate(-50)
      rect(100,425,40,340)
      translate(100,100)
      rect(100,235,40,540)
      translate(100,100)
      rect(100,135,40,480)
    }
  }
  fill(220)
  rotate(-50)
  rect(100,425,40,340)
  translate(100,100)
  rect(100,235,40,540)
  translate(100,100)
  rect(100,135,40,480)
  pop()

  //Bottom Left
  push()
  if (mouseIsPressed){
    if(mouseButton == LEFT){
      fill(mouseX-200)
      rotate(50)
      rect(680,65,40,800)
      translate(-125,-125)
      rect(680,85,40,800)
      translate(-125,-125)
      rect(680,336,40,800)
    }
  }
  fill(220)
  rotate(50)
  rect(680,65,40,800)
  translate(-125,-125)
  rect(680,85,40,800)
  translate(-125,-125)
  rect(680,336,40,800)
  pop()

  //Dividers
  fill(255);
  rect(0,385,width,30);
  rect(385,0,30,height);
  
  //Background Randomness
  if (mouseIsPressed){
    if(mouseButton == LEFT){
      fill(random(255),random(255),random(255))
      translate(-random(850),random(850))
      rect(800,-50,40,80)
    }
  }

  //Background Reset
  if (keyIsPressed){
    if(key === ' '){
      push()
      fill(random(80,150));
      rect(0,0,400,400)
      pop()
      
      push()
      fill(random(80,150));
      rect(400,0,400,400)
      pop()
      
      push()
      fill(random(80,150));
      rect(0,400,400,400)
      pop()
      
      push()
      fill(random(80,150));
      rect(400,400,400,400)
      pop()
    }
  }

}
