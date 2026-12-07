let character;
let bpm = 76;
let energy = 68;
let callActive = false;
let callName = "unknown number";
// used camera ascii effect, used professor moon's code! for this part and changed it a bit to fit my interface (i removed the mirroring of the actual camera without effect) so it doesnt stick out
//used some code inspiration from presentation 12.1 of pixel manipulation for the most part
let chars = [" ", ".", "-", "=", "+", "%", "O", "0", "$", "#", "@"];
let cam;
let gridSize = 8;
let fontSize = 14;
// alarm is for the colors, hacked also changes the reflection itself (red was the colour, initially i was thinking of using something else but then its the color that screams DANGER! The most)
let alarm = false;
let hacked = false;
// 0 = still in the main story, 1 and 2 are the two endings
let ending = 0;
let registered = false;
let userName = "";
let nameLetters = [];
let alphabet = [];
// individual allowed keys (same array indexing from one of presentations) so user doesn't type in some unrelated/unreadable characters, i know there are simpler method but i didnt want to rewrite this part (i think the method is called splice?)
alphabet = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  " ",
];
let gender = "";
let bgMusic, alarmSound;
let ready = false;
let ads = [];
let messageNumber = 0;
let reply = "";
// counts how many permissions the user gives to the system (including installing ads, and other stuff)
let trust = 0;
let callerNumber = 0;

let callerNames = ["private caller", "REFLECTION support"];
// used some array methods (8.1?? presentation)
let messages = [
  "Allow access to your memories?",
  "Install emotional upgrade?",
  "Someone is using your identity.",
  "Do you trust your reflection?",
];
let adTexts = [
  "BUY BACK YOUR MEMORIES",
  "FEEL LESS. LIVE MORE.",
  "CHROME FOR YOUR MIND",
];

// cyberpunk edgerunners and 2077 reference!

// async assets load, my audios (i picked two, ambience/ethereal sound from a free sound library, i'll site it in a separate document, and alarm/emergency sound from the same soun library, i will announce trigger warning for loud sounds before presenting)
// CC Lab 8.2b Sound | F26
async function setup() {
  createCanvas(1000, 720);
  character = new UserCharacter();
  textFont("monospace");
  cam = createCapture(VIDEO);
  cam.size(480, 300);
  cam.hide(); // dont need the actual camera to be displayed
  bgMusic = await loadSound("assets/background.mp3");
  alarmSound = await loadSound("assets/alarm.mp3");

  // caller photo code but i didnt hyave time to choose upload and format them </3
  ready = true;
}

function draw() {
  background("#304c49");
  if (ready == false) {
    fill(255);
    text("loading system...", 40, 60);
  } else if (registered == false) {
    drawRegistration();
  } else if (ending != 0) {
    drawEnding();
  } else {
    // geometric pattern
    noStroke();
    if (alarm == true) fill("#821e32");
    else fill("#382253");
    if (alarm == true) background("#60151e");
    quad(0, 350, 800, 220, 1000, 720, 0, 720);
    if (alarm == true) fill("#380d20");
    else fill("#242b53");
    quad(400, 0, 1000, 0, 1000, 720, 450, 650);
    drawHeader();
    drawCharacterWindow();
    drawRightWindows();
    drawVitals();
    if (hacked == true) drawInvasion();
    else {
      for (let i = 0; i < ads.length; i++) ads[i].display();
    }
  }
}

// name and gender show up in the subject window after connecting (i couldn’t do a more inclusive options sadly, in the future i’d have added pronouns as well, but technically this part doesn’t play much role)
function drawRegistration() {
  fill("#171327");
  stroke("#00ef75");
  rect(170, 110, 660, 490);
  noStroke();
  fill("#00ef75");
  textSize(30);
  text("REFLECTION OS / 2077", 220, 180);
  textSize(15);
  text("type your name / press - to delete", 220, 235);
  noFill();
  stroke("#eee9e7");
  rect(220, 250, 550, 50);
  noStroke();
  fill("#eee9e7");
  textSize(22);
  text(userName + "_", 235, 283);
  textSize(15);
  text("select gender", 220, 340);
  button(220, 360, 160, 40, "female");
  button(400, 360, 160, 40, "male");
  button(580, 360, 190, 40, "other / skip");
  fill("#f0c25b");
  text("selected: " + gender, 220, 440);
  button(220, 480, 550, 55, "connect to reflection");
}

function drawHeader() {
  noFill();
  stroke("#eee9e7");
  strokeWeight(2);
  rect(40, 25, 920, 65, 18);
  noStroke();
  fill("#eee9e7");
  textSize(28);
  if (hacked == true) text("unauthorized log in...", 75, 68);
  else text("REFLECTION OS // online", 75, 68);
  fill("#ff3333");
  textSize(25);
  text("!!", 910, 70);
  noFill();
  stroke("#eee9e7");
  rect(65, 100, 870, 60, 12);
  noStroke();
  fill("#eee9e7");
  textSize(18);
  if (hacked == true) text("WARNING / identity compromised", 100, 140);
  else text("network connected // subject " + userName, 100, 140);
}

function drawCharacterWindow() {
  stroke("#eee9e7");
  strokeWeight(3);
  noFill();
  rect(55, 190, 540, 390);
  noStroke();
  fill("#30204e");
  rect(60, 195, 530, 380);
  character.display(315, 355);
  fill("#eee9e7");
  textSize(16);
  text("subject 001 / " + userName, 105, 520);
  fill("#00ef75");
  textSize(12);
  text("reflection status: " + character.mood, 105, 545);
  button(105, 550, 180, 30, "synchronize");
  // decided to use camera instead of drawing a face
  fill("#f0c25b");
  textSize(10);
  text("ID / " + gender, 410, 545);
}

function drawRightWindows() {
  // messages window! It doesnt work that well but looks good. I wanted it to look like actual phone/ ipad display so user gets messages, calls and etc! And pop-up ads just like out devices do
  noFill();
  stroke("#eee9e7");
  strokeWeight(2);
  rect(625, 190, 320, 115);
  noStroke();
  fill("#eee9e7");
  textSize(18);
  text("messages [" + (messageNumber + 1) + "]", 640, 220);
  fill("#00ef75");
  textSize(12);
  text(messages[messageNumber], 640, 245);
  textSize(10);
  text(reply, 640, 262);
  button(640, 270, 140, 25, "accept");
  button(790, 270, 140, 25, "refuse");
  // appointments window
  noFill();
  stroke("#eee9e7");
  rect(625, 330, 320, 115);
  noStroke();
  fill("#eee9e7");
  textSize(18);
  text("appointments", 655, 365);
  fill("#00ef75");
  textSize(11);
  text("22:00 / memory calibration", 655, 390);
  text("security level: " + (100 - messageNumber * 25) + "%", 655, 410);
  // incoming call window
  noFill();
  stroke("#eee9e7");
  rect(625, 470, 320, 105);
  noStroke();
  fill("#eee9e7");
  textSize(18);
  text("incoming call", 640, 495);
  if (callActive == true) {
    {
      fill("#30204e");
      rect(640, 505, 48, 48);
      fill("#00ef75");
      ellipse(664, 519, 15, 15);
      ellipse(664, 541, 28, 17);
    }
    fill("#00ef75");
    textSize(11);
    text(callName, 700, 520);
    button(700, 535, 100, 25, "answer");
    button(810, 535, 110, 25, "decline");
  } else {
    fill("#00ef75");
    textSize(12);
    text("no active calls", 655, 535);
    button(655, 545, 120, 23, "simulate call");
  }
}

// the sync bar gets wider as the sync value goes up, i wanted it to be a little imposing?
function drawVitals() {
  noFill();
  stroke("#eee9e7");
  strokeWeight(2);
  rect(55, 610, 890, 85);
  noStroke();
  fill("#eee9e7");
  textSize(19);
  text("VITALS", 80, 640);
  textSize(14);
  text("BPM: " + bpm, 80, 672);
  text("energy: " + energy + "%", 240, 672);
  fill("#00ef75");
  textSize(11);
  text("sync: " + character.sync + "%", 460, 650);
  rect(460, 660, character.sync * 2, 8);
  button(760, 635, 150, 35, "update data");
  // fake data, not actual measurements from the camera due to lack of time, initial plan for me was to use some apis of face tracking but it would’ve been really complicated and harder to load + it is a paid api for most good ones available
}

// CC Lab 9.1 OOP presentation (some parts of codes i copied/typed out looking at/ directly from the examples shown because when i tried writing entirely on my own it didnt work properly. The moods are limited, but theyre also only dependent on vitals which are randomized for the most part
class UserCharacter {
  constructor() {
    this.mood = "calm";
    this.sync = 78;
    this.size = 1;
  }
  update() {
    if (bpm > 110 || hacked == true) this.mood = "stressed";
    else if (energy < 35) this.mood = "tired";
    else this.mood = "calm";
    this.sync = int((energy + bpm) / 2);
    this.sync = constrain(this.sync, 0, 100);
    if (hacked == true) this.sync = 15;
  }
  // each square of the camera gets turned into one character depending on brightness
  display(x, y) {
    push();
    translate(x - 240, y - 150);
    noStroke();
    fill("#171327");
    rect(0, 0, 480, 300);
    // used prof moon's ascii camera code here, just changed the size, color and position to fit the character window, also wanted it to look more like a reflection so i mirrored it
    cam.loadPixels();
    textFont("monospace");
    textSize(gridSize);
    textAlign(CENTER, CENTER);
    if (cam.pixels.length >= cam.width * cam.height * 4) {
      for (let y = 0; y < cam.height; y += gridSize) {
        for (let x = 0; x < cam.width; x += gridSize) {
          let index = (cam.width - 1 - x + y * cam.width) * 4;
          let r = cam.pixels[index + 0];
          let g = cam.pixels[index + 1];
          let b = cam.pixels[index + 2];
          let avg = (r + g + b) / 3;
          let cIndex = floor(
            constrain(map(avg, 0, 255, 0, chars.length), 0, chars.length - 1)
          );
          if (hacked == true) fill("#ff5555");
          else fill("#00ef75");
          text(chars[cIndex], x + gridSize / 2, y + gridSize / 2);
        }
      }
    } else {
      fill("#00ef75");
      textSize(14);
      text("camera unavailable / allow access", 240, 150);
    }
    pop();
  }
  interact() {
    this.sync += 5;
    this.sync = constrain(this.sync, 0, 100);
    this.mood = "connected";
  }
}

// i used oop (as before) and dynamic arrays for the pop-up ads! Also mainly inspiration from cyberpunk and night city, i wanted it to create some feeling of annoyance in the user/ audience
// each ad has its own position and text, same class but different objects
class Advertisement {
  constructor(x, y, title) {
    this.x = x;
    this.y = y;
    this.title = title;
  }
  display() {
    stroke("#f0c25b");
    fill("#30204e");
    rect(this.x, this.y, 320, 115);
    noStroke();
    fill("#f0c25b");
    rect(this.x, this.y, 320, 23);
    fill("#171327");
    textSize(12);
    text("SPONSORED / NIGHT CITY", this.x + 10, this.y + 16);
    fill("#eee9e7");
    textSize(15);
    text(this.title, this.x + 12, this.y + 55);
    button(this.x + 12, this.y + 75, 140, 25, "install");
    button(this.x + 165, this.y + 75, 140, 25, "close");
  }
}

function button(x, y, w, h, label) {
  push();
  noFill();
  stroke("#00ef75");
  strokeWeight(1);
  rect(x, y, w, h);
  noStroke();
  fill("#00ef75");
  textSize(12);
  textAlign(CENTER, CENTER);
  text(label, x + w / 2, y + h / 2);
  pop();
}

// replies dont technically effect the story, i wanted it to be way more interactive but the ending only depends on last choice sadly, if i will have more time id add the trust score (good answer score option) so it depends on users actions more and actually feels like a game (my inspo was visual novels. But then it will need save buttons because it would (might) annoy audience to have to replay the entire thing over the incorrect answers)
function nextMessage(accepted) {
  if (accepted == true) {
    trust += 1;
    reply = "permission granted";
  } else reply = "permission denied";
  bpm += 13;
  energy -= 10;
  character.update();
  if (messageNumber == messages.length - 1) {
    startInvasion();
  } else {
    messageNumber += 1;
    ads.push(
      new Advertisement(
        150 + messageNumber * 35,
        240 + messageNumber * 15,
        adTexts[messageNumber - 1]
      )
    );
  }
}
// stop the ambience first so the two sounds dont overlap (it was a complicated proces) so it depends on whether there was a hacker invasion (if not ambience keeps playing)
function startInvasion() {
  hacked = true;
  alarm = true;
  bpm = 132;
  energy = 21;
  character.update();
  bgMusic.stop();
  alarmSound.loop();
  alarmSound.play();
}
function drawInvasion() {
  // glitches made with rectangles, not an actual hack
  noStroke();
  fill(255, 0, 50, 60);
  for (let i = 0; i < 12; i++)
    rect(random(0, 850), random(190, 600), random(20, 120), 3);
  stroke("#ff5555");
  fill("#171327");
  rect(200, 260, 600, 200);
  noStroke();
  fill("#ff5555");
  textSize(25);
  text("SYSTEM COMPROMISED", 245, 310);
  textSize(14);
  text("permissions granted: " + trust, 245, 345);
  button(245, 380, 220, 45, "surrender control");
  button(510, 380, 220, 45, "disconnect");
}
// disconnecting and giving up control lead to different screens (ending upcoming)
function drawEnding() {
  if (ending == 1) {
    background("#171327");
    fill("#00ef75");
    textSize(30);
    text("CONNECTION TERMINATED", 240, 320);
    textSize(16);
    text("Your identity belongs to you again.", 300, 370);
  } else {
    background("#350b17");
    fill("#ff3333");
    textSize(30);
    text("IDENTITY OVERWRITTEN", 260, 320);
    textSize(16);
    text("You are now part of the system.", 320, 370);
  }
}
// if statement used! To switch between endings (once again, sadly the trust score not implemented like was planned initially)
function keyPressed() {
  if (registered == false) {
    // names are stored as individual letters for simplicity
    if (key == "-") {
      if (nameLetters.length > 0) {
        nameLetters.splice(nameLetters.length - 1, 1);
      }
    } else {
      for (let i = 0; i < alphabet.length; i++) {
        if (key == alphabet[i] && nameLetters.length < 20) {
          nameLetters.push(key);
        }
      }
    }
    // put all the letters back together after adding or deleting one
    userName = "";
    for (let i = 0; i < nameLetters.length; i++) {
      userName += nameLetters[i];
    }
  }
}
function mousePressed() {
  if (ready == true && ending == 0) {
    if (registered == false) {
      if (
        mouseX > 220 &&
        mouseX < 220 + 160 &&
        mouseY > 360 &&
        mouseY < 360 + 40
      )
        gender = "female";
      if (
        mouseX > 400 &&
        mouseX < 400 + 160 &&
        mouseY > 360 &&
        mouseY < 360 + 40
      )
        gender = "male";
      if (
        mouseX > 580 &&
        mouseX < 580 + 190 &&
        mouseY > 360 &&
        mouseY < 360 + 40
      )
        gender = "other / skip";
      if (
        mouseX > 220 &&
        mouseX < 220 + 550 &&
        mouseY > 480 &&
        mouseY < 480 + 55 &&
        nameLetters.length > 0 &&
        gender != ""
      ) {
        registered = true;
        userStartAudio();
        bgMusic.loop();
        bgMusic.play();
      }
    } else if (hacked == true) {
      if (
        mouseX > 245 &&
        mouseX < 245 + 220 &&
        mouseY > 380 &&
        mouseY < 380 + 45
      )
        ending = 2;
      if (
        mouseX > 510 &&
        mouseX < 510 + 220 &&
        mouseY > 380 &&
        mouseY < 380 + 45
      )
        ending = 1;
      if (ending != 0) alarmSound.stop();
    }
    // only the popup buttons should work while an ad is open
    else if (ads.length > 0) {
      let a = ads[ads.length - 1];
      if (
        mouseX > a.x + 12 &&
        mouseX < a.x + 12 + 140 &&
        mouseY > a.y + 75 &&
        mouseY < a.y + 75 + 25
      ) {
        trust += 1;
        ads.splice(ads.length - 1, 1);
      } else if (
        mouseX > a.x + 165 &&
        mouseX < a.x + 165 + 140 &&
        mouseY > a.y + 75 &&
        mouseY < a.y + 75 + 25
      )
        ads.splice(ads.length - 1, 1);
    } else {
      if (
        mouseX > 105 &&
        mouseX < 105 + 180 &&
        mouseY > 550 &&
        mouseY < 550 + 30
      )
        character.interact();
      if (
        mouseX > 640 &&
        mouseX < 640 + 140 &&
        mouseY > 270 &&
        mouseY < 270 + 25
      )
        nextMessage(true);
      else if (
        mouseX > 790 &&
        mouseX < 790 + 140 &&
        mouseY > 270 &&
        mouseY < 270 + 25
      )
        nextMessage(false);
      if (callActive == true) {
        if (
          mouseX > 700 &&
          mouseX < 700 + 100 &&
          mouseY > 535 &&
          mouseY < 535 + 25
        ) {
          reply = "caller: dont trust the system";
          callActive = false;
        } else if (
          mouseX > 810 &&
          mouseX < 810 + 110 &&
          mouseY > 535 &&
          mouseY < 535 + 25
        )
          callActive = false;
      } else if (
        mouseX > 655 &&
        mouseX < 655 + 120 &&
        mouseY > 545 &&
        mouseY < 545 + 23
      ) {
        callActive = true;
        callName = callerNames[callerNumber];
        // go back to the first caller once we reach the end of the array
        callerNumber += 1;
        if (callerNumber >= callerNames.length) callerNumber = 0;
      }
      if (
        mouseX > 760 &&
        mouseX < 760 + 150 &&
        mouseY > 635 &&
        mouseY < 635 + 35
      ) {
        bpm = int(random(65, 130));
        energy = int(random(20, 100));
        character.update();
      }
    }
  }
}
// alarm: deleted_user_746442 / 625420
// background: cat-fox_alex / 883388
