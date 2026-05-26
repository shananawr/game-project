/*
- for the p5.Sound library look here https://p5js.org/reference/#/libraries/p5.sound
https://freesound.org/
*/

var floorPos_y;

var isLeft;
var isRight; 
var isFalling; 
var isPlummeting; 

var collectables;
var canyons;
var flagPole;

var game_score;
var lives; 
var gameOver; 

var cameraPosX;

function preload()
{
    soundFormats('mp3','wav');
    
    //load sounds 
    jumpSound = loadSound('assets/jump.wav');
    jumpSound.setVolume(0.2);
    
    collectableSound = loadSound('assets/collectable.wav');
    collectableSound.setVolume(0.2);
    
    fallSound = loadSound('assets/fall.wav');
    fallSound.setVolume(0.2);
    
    enemySound = loadSound('assets/enemy.wav');
    enemySound.setVolume(0.1);
    
    //load images 
    lifeToken = loadImage('assets/health.png');
    collectable = loadImage('assets/collectable2.png');
    floor2 = loadImage('assets/floor2.png')
    enemy = loadImage('assets/enemy2.png');
    canyon = loadImage('assets/canyon.png');
    background1 = loadImage('assets/background1.png');
    moon = loadImage('assets/moon.png');
}


function setup()
{
	createCanvas(1024, 576);
    lives = 3; 
    gameOver = false;
    restartGame();  
}


function restartGame()
{
    
    floorPos_y = height * 3/4;
    gameChar_x = 100;
    gameChar_y = floorPos_y;

    gameChar_Hands = 7;
    gameChar_FeetWidth = 10;
    gameChar_FeetHeight = 5;
    gameChar_Size = 1.9;
    gameChar_Width = 40;

    isLeft = false;
    isRight = false;
    isFalling = false; 
    isPlummeting = false; 

    var collectable1 = {x_pos: 200, y_pos: 365, size: 11, isFound: false};
    var collectable2 = {x_pos: 1000, y_pos: 365 - 80, size: 11, isFound: false};
    var collectable3 = {x_pos: 1420, y_pos: floorPos_y - 160, size: 11, isFound: false};
    var collectable4 = {x_pos: 1490, y_pos: floorPos_y - 160, size: 11, isFound: false};
    var collectable5 = {x_pos: 1625, y_pos: floorPos_y - 210, size: 11, isFound: false};
    var collectable6 = {x_pos: 2300, y_pos: 365, size: 11, isFound: false};
    var collectable7 = {x_pos: 370, y_pos: floorPos_y - 175, size: 11, isFound: false};
    collectables = [collectable1, collectable2, collectable3, collectable4, collectable5, collectable6, collectable7];

    var canyon1 = {x_pos: 300, width: 120};
    var canyon2 = {x_pos: 1000, width: 120};
    var canyon3 = {x_pos: 2000, width: 120};
    var canyon4 = {x_pos: 2600, width: 120};
    canyons = [canyon1, canyon2, canyon3, canyon4];

    var tree1 = {pos_x: 5, height: 170, pos_y: floorPos_y - 170}
    var tree2 = {pos_x: 700, height: 170, pos_y: floorPos_y - 170}
    var tree3 = {pos_x: 900, height: 170, pos_y: floorPos_y - 170}
    var tree4 = {pos_x: 1350, height: 170, pos_y: floorPos_y - 170}
    var tree5 = {pos_x: 1350, height: 170, pos_y: floorPos_y - 170}
    trees = [tree1, tree2, tree3, tree4];
    
    var cloud0 = {pos_x: random(10,width), pos_y: random(20,100), size: random(50,80)};
    var cloud1 = {pos_x: random(10,width), pos_y: random(100,200), size: random(50,80)};
    var cloud2 = {pos_x: random(10,width), pos_y: random(200,250), size: random(50,80)};
    clouds = [cloud0, cloud1, cloud2];

    var mountain1 = {pos_x: 150}
    var mountain2 = {pos_x: 450}
    var mountain3 = {pos_x: 300}
    var mountain4 = {pos_x: 1400}
    var mountain5 = {pos_x: 1200}
    var mountain6 = {pos_x: 1600}
    var mountain7 = {pos_x: 2400}
    var mountain8 = {pos_x: 2700}
    mountains = [mountain1, mountain2, mountain3, mountain4, mountain5, mountain6, mountain7, mountain8];
    
    game_score = 0; 
    
    flagPole = {isReached: false, x_pos: 3000};
    
    onPlatform = false; 
    platforms = [];
    platforms.push(createPlatform(300, floorPos_y - 110, 100));
    platforms.push(createPlatform(1400, floorPos_y - 100, 100));
    platforms.push(createPlatform(1550, floorPos_y - 150, 100));
    platforms.push(createPlatform(2500, floorPos_y - 100, 100));
    
    hitByEnemy = false;
    enemies = [];
    enemies.push(createEnemy(650, floorPos_y - 10, 10));
    enemies.push(createEnemy(850, floorPos_y - 10, 10));
    enemies.push(createEnemy(1500, floorPos_y - 10, 10));
    enemies.push(createEnemy(2200, floorPos_y - 10, 10));
    
    cameraPosX = 0;
}

function draw()
{    
    //side scrolling 
    cameraPosX = gameChar_x - 150;

    ///////////DRAWING CODE//////////
    //background & moon
    image(background1, 0, 0, width, height);
    image(moon, width/2.5, height/30, 190, 190);

    //Side scrolling 
    push();
    translate(-cameraPosX, 0);
    
    //GROUND
    image(floor2, -200, floorPos_y, width + 3000, height - floorPos_y);          

    //MOUNTAINS
    drawMountains();

    //CLOUDS
    drawClouds();
    animateClouds();

    //TREE
    drawTrees();

    //CANYON
    drawCanyons();

    //COLLECTABLE
    drawCollectables();
    
    //platforms
    drawPlatforms();
    
    //ENEMY
    drawEnemies();
    
    //GAME OVER WRITING     
    if(gameOver)
        {
            drawGameOver();
            gameChar_x = width/2;
            gameChar_y = floorPos_y; 
            return; 
        }

    //GAME CHARACTER 
    if(isLeft && isFalling)
    {
        // add your jumping-left code
        drawGameCharIsLeftAndIsFalling();
    }

    else if(isRight && isFalling)
    {
        // add your jumping-right code
        drawGameCharIsRightAndIsFalling();
    }

    else if(isLeft)
    {
        // add your walking left code
        drawGameCharIsLeft();
    }

    else if(isRight)
    {
        // add your walking right code
        drawGameCharIsRight();
    }

    else if(isPlummeting || isFalling)
    {
        // add your jumping facing forwards code
        drawGameCharIsFallingOrIsPlummeting();
    }

    else if(onPlatform)
    {
        drawGameCharStandingFront();
    }

    else if(onPlatform && isLeft)
    {
        drawGameCharIsLeft();
    }

    else if(onPlatform && isRight)
    {
        drawGameCharIsRight();
    }
        
    else
    {
        drawGameCharStandingFront();  
    }

    //draw flag pole
    renderFlagpole();
    
    //side scroller 
    pop();
    
    //life tokens 
    drawLifeTokens();

    //game score draw
    fill(255);
    noStroke();
    textSize(20);
    text("Score: " + game_score, 20, 30);

    ///////////INTERACTION CODE//////////
    //Put conditional statements to move the game character below here
    if (hitByEnemy)
    {
        checkIfPlayerDead();
        return;
    }
    
    if (isPlummeting)
    {
        gameChar_y += 6;
        checkIfPlayerDead(); 
        return; 
    }
    
//Lateral movement 
    if (isLeft == true)
    {
        gameChar_x -= 6;
    }

    else if (isRight == true)
    {
        gameChar_x += 6;
    }
    
    if(gameChar_y < floorPos_y)
    {
        //gameChar_y += 1;
        isFalling = true;
    }
    
    else
    {
        isFalling = false;
    }
    
    checkFlagpole();
    checkIfGameCharIsOverAnyCanyons();
    checkIfGameCharInAnyCollectableRange();
    checkIfCharacterIsOnAnyPlatforms();    
    checkIfGameCharHitByAnyEnemy();
}


function keyPressed()
{
    // if statements to control the animation of the character when keys are pressed.
    //open up the console to see how these work
    console.log("keyPressed: " + key);
    console.log("keyPressed: " + keyCode);
    
    //ensures game does not detect any keys after plays wins/lost 
    if (gameOver)
    {
        return; 
    }

//  lateral movement 
    if (keyCode == 37)
    {
        isLeft = true;
    }

    else if (keyCode == 39)
    {
        isRight = true;
    }

    //jumping 
    else if (keyCode == 32)
    {
        //ensure game char is only allowed to jump when it's touching ground
        if (gameChar_y >= floorPos_y || onPlatform)
        {
            gameChar_y -= 150;
            jumpSound.play();
        }
    }
}

function keyReleased()
{
    // if statements to control the animation of the character when
    // keys are released.
    console.log("keyReleased: " + key);
    console.log("keyReleased: " + keyCode);

    //ensures game does not detect any keys after plays wins/lost 
    if (gameOver)
    {
        return; 
    }
    
    //lateral movement     
    if (keyCode == 37)
    {
        isLeft = false;
    }

    else if (keyCode == 39)
    {
        isRight = false;
    }
}

function drawCollectables()
{
    for (var i = 0; i < collectables.length; i++)
    {
        drawCollectable(collectables[i]);
    }
}

function drawCollectable(t_collectable)
{
    //t_collectable to be drawn when not found 
    if (t_collectable.isFound == false)
    {
        image(collectable, 
              t_collectable.x_pos, t_collectable.y_pos + 20, 
              t_collectable.size + 25, t_collectable.size + 25);
    }   
}

function checkIfGameCharInAnyCollectableRange()
{
    for (var i = 0; i < collectables.length; i++)
    {
        checkIfGameCharInCollectableRange(collectables[i]);
    }
}

function checkIfGameCharInCollectableRange(t_collectable)
{
    if (t_collectable.isFound == false)
    {
        var d = dist(gameChar_x, gameChar_y, t_collectable.x_pos, t_collectable.y_pos)
        if (d < 70)  
        {
            t_collectable.isFound = true;
            game_score += 1; 
            collectableSound.play();
        }
    }
}

//CANYON
function drawCanyons()
{
    for (var i = 0; i < canyons.length; i++)
    {
        drawCanyon(canyons[i])
    }
}

function drawCanyon(t_canyon)
{
    //t_canyon draw
    fill(0, 0, 0);
    rect(t_canyon.x_pos, floorPos_y, t_canyon.width, height - floorPos_y);
    image(canyon, 
          t_canyon.x_pos, floorPos_y + t_canyon.width - 40,
          120, 75);

}

function checkIfGameCharIsOverAnyCanyons()
{
    for (var i = 0; i < canyons.length; i++)
    {
        checkIfGameCharIsOverCanyon(canyons[i]);
    }
}

function checkIfGameCharIsOverCanyon(t_canyon)
{
    //check if game char is on the floor 
    var cond1 = gameChar_y == floorPos_y;
    var cond2 = gameChar_x - gameChar_Width/2 > (t_canyon.x_pos); 
    var cond3 = gameChar_x + gameChar_Width/2 < (t_canyon.x_pos + t_canyon.width);
    
    if (cond1 && cond2 && cond3)
    {
        isPlummeting = true;
        fallSound.play();
    }
    
}

function renderFlagpole()
{
    push();
    strokeWeight(5);
    stroke(255,0,0);
    line(flagPole.x_pos, floorPos_y, flagPole.x_pos, floorPos_y - 250);
    fill(255,0,255);
    noStroke();
    
    if (flagPole.isReached)
    {
        //flag up 
        rect(flagPole.x_pos, floorPos_y - 250, 50, 50);
    }
    
    else 
    {
        //flag down
        rect(flagPole.x_pos, floorPos_y - 50, 50, 50);
    }
    
    pop();
}

function checkFlagpole()
{
    var d = abs(gameChar_x - flagPole.x_pos);
     if (d < 15)
     {
         flagPole.isReached = true; 
         //players wins
         gameOver = true; 
     }

}