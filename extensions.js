var platforms; 
var onPlatform; 

var enemies;
var hitByEnemy; 

var lastDeathTime = 0;

//PLATFORM
function createPlatform(x,y,length)
{
    return new Platform(x,y,length);
}

function drawPlatforms()
{
    for(var i=0; i<platforms.length; i++)
    {
        platforms[i].draw();
    }
}

function Platform(x,y,length)
{
    this.x = x;
    this.y = y;
    this.length = length;

    this.draw = function()
    {
        image(floor2, this.x, this.y, this.length + 70, this.length - 70);         
    }
    
    this.checkContact = function(gc_x, gc_y)
    {
        //checks for x pos 
        if(gc_x + 50 > this.x && gc_x < this.x + 50 + this.length)
        {
            //check for y pos - game char is on platform
            var d = this.y - gc_y;
            if(d >= 0 && d < 1)
            {
                return true
            }
        }
        return false;
    }
}

function checkIfCharacterIsOnAnyPlatforms()
{
    if(isFalling)
    {
        var isContact = false;
        onPlatform = false;
        
        for(var i=0; i < platforms.length; i++)
        {
            isContact = platforms[i].checkContact(gameChar_x, gameChar_y);
            if(isContact)
            {
                onPlatform = true;
                break;
                drawGameCharStandingFront();
            }
        }
        
        if(!isContact)
        {
            gameChar_y += 5;
        }
    }
}

//ENEMY
function createEnemy(x,y,range)
{
    return new Enemy(x,y,range);
}

function drawEnemies()
{
    //draw enemies
    for(var i=0; i<enemies.length; i++)
    {
        enemies[i].draw();
    }
}

function Enemy(x,y,range)
{
    this.x = x;
    this.y = y;
    this.range = range;
    
    this.currentX = x;
    this.inc = 1;
    
    this.update = function()
    {
        this.currentX += this.inc;
        if(this.currentX > this.x + this.range)
        {
            this.inc = -1;
        }
        else if(this.currentX < this.x)
        {
            this.inc = 1;
        }
    }
    
    this.draw = function()
    {
        this.update();
        image(enemy, this.currentX, this.y - 20, 30, 30);
    }
    
    this.checkContact = function(gc_x, gc_y)
    {
        var d = dist(gc_x, gc_y, this.currentX, this.y);
        if(d<20)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
    
}

function checkIfGameCharHitByAnyEnemy(){
    
    if(hitByEnemy)
    {
        return;    
    }
    
    for(var i=0; i<enemies.length; i++)
    {
        var isContact = enemies[i].checkContact(gameChar_x,gameChar_y);
        if(isContact)
        {
            hitByEnemy = true;
            enemySound.play();
            break;
        }
    }
}

function checkIfPlayerDead()
{
    if (gameChar_y > height || hitByEnemy)
    {
        //decrement live
        lives--; 
        //restart games if there is lives remaining
        if (lives > 0)
        {
            restartGame(); 
        }
        else
        {
            //player lost 
            gameOver = true; 
        }
    }
}

function drawGameOver()
{
    fill(0);
    textSize(100);
    text("Game over", width/2, height/2-100);
    
    if (lives > 0)
    {
        text("You won!", width/2, height/2);
    }
    else
    {
        text("You lost!", width/2, height/2);
    }        
}

function drawLifeTokens()
{
    fill(255,0,0);
    for (var i =0; i < lives; i++)
    {
        fill(255);
        noStroke();
        textSize(20);
        text("Lives: ", 20, 63);
        image(lifeToken, 35*i+90, 40, 30, 30);
    }
}