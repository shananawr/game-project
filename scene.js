var mountains;
var trees;
var clouds;

function animateClouds()
{
    clouds[0].pos_x = clouds[0].pos_x + 1; 
    clouds[1].pos_x = clouds[1].pos_x + 1;
    clouds[2].pos_x = clouds[2].pos_x + 1;
}

function drawClouds()
{
    drawCloud(clouds[0]);
    drawCloud(clouds[1]);
    drawCloud(clouds[2]);
}

function drawCloud(t_cloud)
{
    noStroke();
    fill(128,128,128);
    ellipse(t_cloud.pos_x, t_cloud.pos_y, 
            t_cloud.size*1.2, t_cloud.size*1.2);
    ellipse(t_cloud.pos_x-40, t_cloud.pos_y, 
            t_cloud.size, t_cloud.size);
    ellipse(t_cloud.pos_x+40, t_cloud.pos_y,
            t_cloud.size, t_cloud.size);
}
    
function drawMountains()
{
    for (var i = 0; i <mountains.length; i++)
    {
        stroke(0);
        strokeWeight(0.4);
        fill(146,114,85);
        triangle(mountains[i].pos_x, floorPos_y,
                 mountains[i].pos_x + 210, floorPos_y - 182, 
                 mountains[i].pos_x + 300, floorPos_y);

        fill(102,68,46);
        triangle(mountains[i].pos_x + 300, floorPos_y,
                 mountains[i].pos_x + 210, floorPos_y - 182, 
                 mountains[i].pos_x + 400, floorPos_y);        
    }    
}

function drawTrees()
{
    for (var i = 0; i < trees.length; i++)
    {
        stroke(0,0,0);
        strokeWeight(1);
        fill(139,79,33);
        rect(trees[i].pos_x, trees[i].pos_y, 25, trees[i].height);

        strokeWeight(1.3);
        fill(100,58,21);
        rect(trees[i].pos_x + 25, trees[i].pos_y, 10, trees[i].height);

        //branches for tree
        fill(40,118,43);
        triangle (trees[i].pos_x - 30, trees[i].pos_y + 20,
                  trees[i].pos_x + 20, trees[i].pos_y - 80,
                  trees[i].pos_x + 45, trees[i].pos_y + 20);

        fill(13,87,37);
        triangle (trees[i].pos_x + 32, trees[i].pos_y + 20, 
                  trees[i].pos_x + 20, trees[i].pos_y - 80,
                  trees[i].pos_x + 60, trees[i].pos_y + 20);    
    }    
}