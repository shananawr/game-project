var gameChar_x;
var gameChar_y;
var gameChar_Hands;
var gameChar_Size;
var gameChar_FeetWidth; 
var gameChar_FeetHeight; 
var gameChar_Width;

function drawGameCharIsLeftAndIsFalling()
{
        //head
        fill(0,0,0);
        ellipse(gameChar_x, 
                gameChar_y - 66 * gameChar_Size, 
                18 * gameChar_Size,
                20 * gameChar_Size);

        //upper body
        triangle(gameChar_x, 
                 gameChar_y - 75 * gameChar_Size,
                 gameChar_x - 8 * gameChar_Size,
                 gameChar_y - 28 * gameChar_Size,
                 gameChar_x + 8 * gameChar_Size,
                 gameChar_y - 28 * gameChar_Size);

        //feet
        fill(0,0,0);
        ellipse(gameChar_x - 22 * gameChar_Size, 
                gameChar_y - 9 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size,
                gameChar_FeetHeight * gameChar_Size);

        ellipse(gameChar_x + 17.5 * gameChar_Size, 
                gameChar_y - 7.8 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight + 4 * gameChar_Size);    

        //face
        fill(245,222,179);
        rect(gameChar_x - 7 * gameChar_Size,
             gameChar_y - 69 * gameChar_Size, 
             10 * gameChar_Size, 
             5 * gameChar_Size);

        //eyes
        fill(0,0,0);
        ellipse(gameChar_x - 5.5 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size,
                2 * gameChar_Size,
                4 * gameChar_Size);

        ellipse(gameChar_x -2 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size,
                2 * gameChar_Size, 
                4 * gameChar_Size);

        //eyebrows
        stroke(0, 0, 0);
        strokeWeight(0.8);
        line(gameChar_x + 3 * gameChar_Size,
             gameChar_y - 70 * gameChar_Size,
             gameChar_x - 3 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)

        line(gameChar_x - 8 * gameChar_Size, 
             gameChar_y - 70 * gameChar_Size, 
             gameChar_x - 4 * gameChar_Size,
             gameChar_y - 68 * gameChar_Size)  

        stroke(255,0,0);
        point(gameChar_x, gameChar_y);

        //legs
        noStroke();
        fill(0,0,0);
        beginShape();
        vertex(gameChar_x - 7 * gameChar_Size, gameChar_y - 30 * gameChar_Size);
        vertex(gameChar_x - 19 * gameChar_Size, gameChar_y - 25 * gameChar_Size);
        vertex(gameChar_x - 23 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x - 17 * gameChar_Size, gameChar_y - 5 * gameChar_Size);
        vertex(gameChar_x - 13 * gameChar_Size, gameChar_y - 20 * gameChar_Size);
        vertex(gameChar_x + 3 * gameChar_Size, gameChar_y - 27 * gameChar_Size);
        endShape();

        beginShape();
        vertex(gameChar_x - 2 * gameChar_Size, gameChar_y - 30 * gameChar_Size);
        vertex(gameChar_x + 2 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x + 21 * gameChar_Size, gameChar_y - 6 * gameChar_Size);
        vertex(gameChar_x + 21 * gameChar_Size, gameChar_y - 11 * gameChar_Size);
        vertex(gameChar_x + 7.5 * gameChar_Size, gameChar_y - 13 * gameChar_Size);
        vertex(gameChar_x + 6 * gameChar_Size, gameChar_y - 30 * gameChar_Size);
        endShape();


        //hand reaching out
        fill(0, 0, 0);
        quad(gameChar_x - 16 * gameChar_Size, gameChar_y - 56 * gameChar_Size,
             gameChar_x - 16 * gameChar_Size, gameChar_y - 50 * gameChar_Size,
             gameChar_x - 5 * gameChar_Size, gameChar_y - 42 * gameChar_Size,
             gameChar_x - 4 * gameChar_Size, gameChar_y - 48 * gameChar_Size);

        ellipse(gameChar_x - 16 * gameChar_Size, 
                gameChar_y - 53 * gameChar_Size,
                5.5 * gameChar_Size, 
                5.5 * gameChar_Size);

        quad(gameChar_x + 16 * gameChar_Size, gameChar_y - 38 * gameChar_Size,
             gameChar_x + 16 * gameChar_Size, gameChar_y - 32 * gameChar_Size,
             gameChar_x + 5 * gameChar_Size, gameChar_y - 42 * gameChar_Size,
             gameChar_x + 4 * gameChar_Size, gameChar_y - 48 * gameChar_Size);

        ellipse(gameChar_x + 16 * gameChar_Size, 
                gameChar_y - 35 * gameChar_Size, 
                5.5 * gameChar_Size,
                5.5 * gameChar_Size);
}

function drawGameCharIsRightAndIsFalling()
{   
        //head
        fill(0,0,0);
        ellipse(gameChar_x, 
                gameChar_y - 66 * gameChar_Size, 
                18 * gameChar_Size, 
                20 * gameChar_Size);

        //upper body
        triangle(gameChar_x, 
                 gameChar_y - 75 * gameChar_Size,
                 gameChar_x - 8 * gameChar_Size, 
                 gameChar_y - 28 * gameChar_Size,
                 gameChar_x + 8 * gameChar_Size, 
                 gameChar_y - 28 * gameChar_Size);

        //feet
        fill(0,0,0);
        ellipse(gameChar_x - 20 * gameChar_Size, 
                gameChar_y - 8 * gameChar_Size, 
                gameChar_FeetWidth - 2 * gameChar_Size, 
                gameChar_FeetHeight + 3 * gameChar_Size);
        ellipse(gameChar_x + 21 * gameChar_Size, 
                gameChar_y - 9 * gameChar_Size, 
                gameChar_FeetWidth + 1 * gameChar_Size,
                gameChar_FeetHeight + 2 * gameChar_Size); 

        //face
        fill(245,222,179);
        rect(gameChar_x - 3, 
             gameChar_y - 69 * gameChar_Size,
             10 * gameChar_Size, 
             5 * gameChar_Size);

        //eyes
        fill(0,0,0);
        ellipse(gameChar_x + 5.5 * gameChar_Size,
                gameChar_y - 66 * gameChar_Size,
                2 * gameChar_Size, 
                4 * gameChar_Size);
        ellipse(gameChar_x + 2 * gameChar_Size,
                gameChar_y - 66 * gameChar_Size,
                2 * gameChar_Size,
                4 * gameChar_Size);

        //eyebrows
        stroke(0, 0, 0);
        strokeWeight(0.8);
        line(gameChar_x - 3 * gameChar_Size,
             gameChar_y - 70 * gameChar_Size, 
             gameChar_x + 3 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)

        line(gameChar_x + 8 * gameChar_Size, 
             gameChar_y - 70 * gameChar_Size,
             gameChar_x + 4 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)  

        //legs
        noStroke();
        fill(0,0,0);
        beginShape();
        vertex(gameChar_x + 7 * gameChar_Size, gameChar_y - 30 * gameChar_Size);
        vertex(gameChar_x + 19 * gameChar_Size, gameChar_y - 25 * gameChar_Size);
        vertex(gameChar_x + 23 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x + 17 * gameChar_Size, gameChar_y - 5 * gameChar_Size);
        vertex(gameChar_x + 13 * gameChar_Size, gameChar_y - 20 * gameChar_Size);
        vertex(gameChar_x - 1 * gameChar_Size, gameChar_y - 27 * gameChar_Size);
        endShape();

        beginShape();
        vertex(gameChar_x + 2 * gameChar_Size, gameChar_y - 30 * gameChar_Size);
        vertex(gameChar_x - 1 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x - 21 * gameChar_Size, gameChar_y - 6 * gameChar_Size);
        vertex(gameChar_x - 21 * gameChar_Size, gameChar_y - 11 * gameChar_Size);
        vertex(gameChar_x - 7.5 * gameChar_Size, gameChar_y - 13 * gameChar_Size);
        vertex(gameChar_x - 6 * gameChar_Size, gameChar_y - 30 * gameChar_Size);
        endShape();

        //hand reaching out
        fill(0, 0, 0);
        quad(gameChar_x + 16 * gameChar_Size, gameChar_y - 56 * gameChar_Size,
             gameChar_x + 16 * gameChar_Size, gameChar_y - 50 * gameChar_Size,
             gameChar_x + 5 * gameChar_Size, gameChar_y - 42 * gameChar_Size,
             gameChar_x + 4 * gameChar_Size, gameChar_y - 48 * gameChar_Size);

        ellipse(gameChar_x + 16 * gameChar_Size, 
                gameChar_y - 53 * gameChar_Size, 
                5.5 * gameChar_Size, 
                5.5 * gameChar_Size);

        quad(gameChar_x - 16 * gameChar_Size, gameChar_y - 38 * gameChar_Size,
             gameChar_x - 16 * gameChar_Size, gameChar_y - 32 * gameChar_Size,
             gameChar_x - 5 * gameChar_Size, gameChar_y - 42 * gameChar_Size,
             gameChar_x - 4 * gameChar_Size, gameChar_y - 48 * gameChar_Size);

        ellipse(gameChar_x - 16 * gameChar_Size, 
                gameChar_y - 35 * gameChar_Size, 
                5.5 * gameChar_Size, 
                5.5 * gameChar_Size);    
}
	
function drawGameCharIsLeft()
{
        //head
        fill(0,0,0);
        ellipse(gameChar_x, 
                gameChar_y - 66 * gameChar_Size, 
                18 * gameChar_Size, 
                20 * gameChar_Size);

        //upper body
        triangle(gameChar_x, 
                 gameChar_y - 75 * gameChar_Size,
                 gameChar_x - 8 * gameChar_Size, 
                 gameChar_y - 28 * gameChar_Size,
                 gameChar_x + 8 * gameChar_Size, 
                 gameChar_y - 28 * gameChar_Size);

        //feet
        ellipse(gameChar_x - 17 * gameChar_Size, 
                gameChar_y - 9 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);

        ellipse(gameChar_x, 
                gameChar_y - 8 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);    

        //face
        fill(245,222,179);
        rect(gameChar_x - 7 * gameChar_Size, 
             gameChar_y - 69 * gameChar_Size, 
             10 * gameChar_Size, 
             5 * gameChar_Size);

        //eyes
        fill(0,0,0);
        ellipse(gameChar_x - 5 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size, 
                2 * gameChar_Size, 
                4 * gameChar_Size);
        ellipse(gameChar_x - 1 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size, 
                2 * gameChar_Size, 
                4 * gameChar_Size);

        //eyebrows
        stroke(0, 0, 0);
        strokeWeight(0.8 * gameChar_Size);
        line(gameChar_x - 8 * gameChar_Size, 
             gameChar_y - 70 * gameChar_Size, 
             gameChar_x - 4 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)

        line(gameChar_x + 6 * gameChar_Size, 
             gameChar_y - 70 * gameChar_Size, 
             gameChar_x - 2 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)  


        //legs
        noStroke();
        fill(0,0,0);
        beginShape();
        vertex(gameChar_x - 6 * gameChar_Size, gameChar_y - 28 * gameChar_Size);
        vertex(gameChar_x - 15 * gameChar_Size, gameChar_y - 19 * gameChar_Size);
        vertex(gameChar_x - 16 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x - 11 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x - 10 * gameChar_Size, gameChar_y - 18 * gameChar_Size);
        vertex(gameChar_x + 6 * gameChar_Size, gameChar_y - 29 * gameChar_Size);
        endShape();

        rect(gameChar_x, 
             gameChar_y - 28 * gameChar_Size, 
             6 * gameChar_Size, 
             22 * gameChar_Size);


        //hand reaching out
        fill(0, 0, 0);
        quad(gameChar_x - 16 * gameChar_Size, gameChar_y - 56 * gameChar_Size,
             gameChar_x - 16 * gameChar_Size, gameChar_y - 50 * gameChar_Size,
             gameChar_x - 5 * gameChar_Size, gameChar_y - 42 * gameChar_Size,
             gameChar_x - 4 * gameChar_Size, gameChar_y - 48 * gameChar_Size);
        ellipse(gameChar_x - 16 * gameChar_Size,
                gameChar_y - 53 * gameChar_Size,
                5.5 * gameChar_Size, 
                5.5 * gameChar_Size);
}
	
function drawGameCharIsRight()
{
       //head
        fill(0,0,0);
        ellipse(gameChar_x,
                gameChar_y - 66 * gameChar_Size, 
                18 * gameChar_Size, 
                20 * gameChar_Size);

        //upper body
        triangle(gameChar_x, 
                 gameChar_y - 75 * gameChar_Size,
                 gameChar_x - 8 * gameChar_Size, 
                 gameChar_y - 28 * gameChar_Size,
                 gameChar_x + 8 * gameChar_Size,
                 gameChar_y - 28 * gameChar_Size);


        //feet
        ellipse(gameChar_x + 17 * gameChar_Size, 
                gameChar_y - 9 * gameChar_Size,
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);
        ellipse(gameChar_x, 
                gameChar_y - 8 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);    

        //face
        fill(245,222,179);
        rect(gameChar_x - 3, 
             gameChar_y - 69 * gameChar_Size, 
             10 * gameChar_Size,
             5 * gameChar_Size);

        //eyes
        fill(0,0,0);
        ellipse(gameChar_x + 5.5 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size, 
                2 * gameChar_Size, 
                4 * gameChar_Size);
        ellipse(gameChar_x + 2 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size,
                2 * gameChar_Size, 
                4 * gameChar_Size);

        //eyebrows
        stroke(0, 0, 0);
        strokeWeight(0.8);
        line(gameChar_x - 3 * gameChar_Size, 
             gameChar_y - 70 * gameChar_Size, 
             gameChar_x + 3 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)

        line(gameChar_x + 8 * gameChar_Size, 
             gameChar_y - 70 * gameChar_Size, 
             gameChar_x + 4 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)  

        //legs
        noStroke();
        fill(0,0,0);
        beginShape();
        vertex(gameChar_x + 6 * gameChar_Size, gameChar_y - 28 * gameChar_Size);
        vertex(gameChar_x + 15 * gameChar_Size, gameChar_y - 19 * gameChar_Size);
        vertex(gameChar_x + 16 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x + 11 * gameChar_Size, gameChar_y - 7 * gameChar_Size);
        vertex(gameChar_x + 10 * gameChar_Size, gameChar_y - 18 * gameChar_Size);
        vertex(gameChar_x - 6 * gameChar_Size, gameChar_y - 29 * gameChar_Size);
        endShape();

        rect(gameChar_x - 6, 
             gameChar_y - 28 * gameChar_Size, 
             6 * gameChar_Size, 
             22 * gameChar_Size);

        //hand reaching out
        fill(0, 0, 0);
        quad(gameChar_x + 16 * gameChar_Size, gameChar_y - 56 * gameChar_Size,
             gameChar_x + 16 * gameChar_Size, gameChar_y - 50 * gameChar_Size,
             gameChar_x + 5 * gameChar_Size, gameChar_y - 42 * gameChar_Size,
             gameChar_x + 4 * gameChar_Size, gameChar_y - 48 * gameChar_Size);

        ellipse(gameChar_x + 16 * gameChar_Size, 
                gameChar_y - 53 * gameChar_Size, 
                5.5 * gameChar_Size, 
                5.5 * gameChar_Size);
}

function drawGameCharIsFallingOrIsPlummeting()
{
       //head
        fill(0,0,0);
        ellipse(gameChar_x, 
                gameChar_y - 66 * gameChar_Size,
                18 * gameChar_Size, 
                20 * gameChar_Size);

        //upper body
        triangle(gameChar_x, 
                 gameChar_y - 75 * gameChar_Size,
                 gameChar_x - 8 * gameChar_Size, 
                 gameChar_y - 28 * gameChar_Size,
                 gameChar_x + 8 * gameChar_Size, 
                 gameChar_y - 28 * gameChar_Size)

        //lower body
        triangle(gameChar_x, 
                 gameChar_y - 65 * gameChar_Size,
                 gameChar_x - 8 * gameChar_Size, 
                 gameChar_y - 3 * gameChar_Size,
                 gameChar_x + 8 * gameChar_Size, 
                 gameChar_y - 3 * gameChar_Size);

        //legs 
        fill(160,160,160);
        triangle(gameChar_x, 
                 gameChar_y - 24 * gameChar_Size,
                 gameChar_x - 2 * gameChar_Size, 
                 gameChar_y - 3 * gameChar_Size,
                 gameChar_x + 2 * gameChar_Size, 
                 gameChar_y - 3 * gameChar_Size);
        //feet
        fill(0,0,0);
        ellipse(gameChar_x - 8 * gameChar_Size, 
                gameChar_y - 5 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);
        ellipse(gameChar_x + 8 * gameChar_Size,
                gameChar_y - 5 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);    

        //face
        fill(245,222,179);
        rect(gameChar_x - 5 * gameChar_Size, 
             gameChar_y - 69 * gameChar_Size, 
             10 * gameChar_Size, 
             5 * gameChar_Size);

        //eyes
        fill(0,0,0);
        ellipse(gameChar_x - 2 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size, 
                2 * gameChar_Size, 
                4 * gameChar_Size);
        ellipse(gameChar_x + 2 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size, 
                2 * gameChar_Size, 
                4 * gameChar_Size);

        //eyebrows
        stroke(0, 0, 0);
        strokeWeight(0.8 * gameChar_Size);
        line(gameChar_x - 5 * gameChar_Size, 
             gameChar_y - 69 * gameChar_Size, 
             gameChar_x - 1 * gameChar_Size,
             gameChar_y - 68 * gameChar_Size)

        line(gameChar_x + 5 * gameChar_Size, 
             gameChar_y - 69 * gameChar_Size, 
             gameChar_x + 1 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size)    

        //HAND UP   
        fill(0,0,0);
        beginShape();
        curveVertex(gameChar_x - 4 * gameChar_Size, gameChar_y - 53 * gameChar_Size);
        curveVertex(gameChar_x - 4 * gameChar_Size, gameChar_y - 53 * gameChar_Size);
        curveVertex(gameChar_x - 11 * gameChar_Size, gameChar_y - 60 * gameChar_Size);
        curveVertex(gameChar_x - 12 * gameChar_Size, gameChar_y - 72 * gameChar_Size);
        curveVertex(gameChar_x - 16 * gameChar_Size, gameChar_y - 72 * gameChar_Size);
        curveVertex(gameChar_x - 15 * gameChar_Size, gameChar_y - 58 * gameChar_Size);
        curveVertex(gameChar_x - 4 * gameChar_Size, gameChar_y - 47 * gameChar_Size);
        curveVertex(gameChar_x - 4 * gameChar_Size, gameChar_y - 47 * gameChar_Size);
        endShape();

        beginShape();
        curveVertex(gameChar_x + 4 * gameChar_Size, gameChar_y - 53 * gameChar_Size);
        curveVertex(gameChar_x + 4 * gameChar_Size, gameChar_y - 53 * gameChar_Size);
        curveVertex(gameChar_x + 11 * gameChar_Size, gameChar_y - 60 * gameChar_Size);
        curveVertex(gameChar_x + 12 * gameChar_Size, gameChar_y - 72 * gameChar_Size);
        curveVertex(gameChar_x + 16 * gameChar_Size, gameChar_y - 72 * gameChar_Size);
        curveVertex(gameChar_x + 15 * gameChar_Size, gameChar_y - 58 * gameChar_Size);
        curveVertex(gameChar_x + 4 * gameChar_Size, gameChar_y - 47 * gameChar_Size);
        curveVertex(gameChar_x + 4 * gameChar_Size, gameChar_y - 47 * gameChar_Size);
        endShape();
}

function drawGameCharStandingFront()
{
       // Head
        fill(0, 0, 0);
        ellipse(gameChar_x, 
                gameChar_y - 66 * gameChar_Size, 
                18 * gameChar_Size, 
                20 * gameChar_Size);

        // Upper body
        triangle(gameChar_x, 
                 gameChar_y - 75 * gameChar_Size,
                 gameChar_x - 10 * gameChar_Size, 
                 gameChar_y - 33 * gameChar_Size,
                 gameChar_x + 10 * gameChar_Size, 
                 gameChar_y - 33 * gameChar_Size);

        // Hands
        ellipse(gameChar_x - 7 * gameChar_Size, 
                gameChar_y - 32 * gameChar_Size,                 
                gameChar_Hands * gameChar_Size);
        ellipse(gameChar_x + 7 * gameChar_Size, 
                gameChar_y - 32 * gameChar_Size,           
                gameChar_Hands * gameChar_Size);

        // Lower body
        triangle(gameChar_x, 
                 gameChar_y - 65 * gameChar_Size,
                 gameChar_x - 8 * gameChar_Size, 
                 gameChar_y - 3 * gameChar_Size,
                 gameChar_x + 8 * gameChar_Size, 
                 gameChar_y - 3 * gameChar_Size);

        // Legs
        fill(160, 160, 160);
        triangle(gameChar_x,
                 gameChar_y - 24 * gameChar_Size,
                 gameChar_x - 2 * gameChar_Size,
                 gameChar_y - 3 * gameChar_Size,
                 gameChar_x + 2 * gameChar_Size,
                 gameChar_y - 3 * gameChar_Size);


        // Feet
        fill(0, 0, 0);
        ellipse(gameChar_x - 8 * gameChar_Size, 
                gameChar_y - 5 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);

        ellipse(gameChar_x + 8 * gameChar_Size, 
                gameChar_y - 5 * gameChar_Size, 
                gameChar_FeetWidth * gameChar_Size, 
                gameChar_FeetHeight * gameChar_Size);

        // Face
        fill(245,222,179);
        rect(gameChar_x - 5 * gameChar_Size, 
             gameChar_y - 69 * gameChar_Size, 
             10 * gameChar_Size, 
             5 * gameChar_Size);

        // Eyes
        fill(0, 0, 0);
        ellipse(gameChar_x - 2 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size, 
                2 * gameChar_Size, 
                4 * gameChar_Size);
        ellipse(gameChar_x + 2 * gameChar_Size, 
                gameChar_y - 66 * gameChar_Size,
                2 * gameChar_Size,
                4 * gameChar_Size);

        // Eyebrows
        stroke(0, 0, 0);
        strokeWeight(0.8 * gameChar_Size);
        line(gameChar_x - 5 * gameChar_Size,
             gameChar_y - 69 * gameChar_Size,
             gameChar_x - 1 * gameChar_Size, 
             gameChar_y - 68 * gameChar_Size);

        line(gameChar_x + 5 * gameChar_Size,
             gameChar_y - 69 * gameChar_Size,
             gameChar_x + 1 * gameChar_Size,
             gameChar_y - 68 * gameChar_Size);
}
