const canvas = document.getElementById("myGame");
const context = canvas.getContext("2d");

// rectangle function
function drawRect(x,y,w,h,color){
    context.fillStyle = color
    context.fillRect(x,y,w,h)
}


// computer paddle
const com = {
    x: canvas.width/2 - 50/2,
    y: 10,
    width: 50,
    height: 10,
    color: "white",
    score: 0
}


// user paddle
const user = {
    x: canvas.width/2 - 50/2,
    y: canvas.height - 10 - 10,
    width: 50,
    height: 10,
    color: "white",
    score: 0
}


//centre line
function centerLine() {
    context.beginPath()
    context.setLineDash([15])
    context.moveTo(0,canvas.height/2)
    context.lineTo(canvas.width,canvas.height/2)
    context.strokeStyle = "white"
    context.stroke()
}


// circle
function drawCircle(x,y,r,color){
    context.fillStyle = color
    context.beginPath()
    context.arc(x,y,r,0,Math.PI*2,false)
    context.closePath()
    context.fill()
}

// ball
const ball = {
    x: canvas.width/2,
    y: canvas.height/2,
    radius: 10,
    speed:1,
    velocityX : 5,
    velocityY : 5,
    color: "white"
}

// score
function drawText(text,x,y,color){
    context.fillStyle = color
    context.font = "32px josefin sans"
    context.fillText(text,x,y)
}


// render (game)
function render(){

    // Make canvas
    drawRect(0,0,400,600,"black");

    // computer paddle
    drawRect(com.x,com.y,com.width,com.height,com.color)

    // user paddle
    drawRect(user.x,user.y,user.width,user.height,user.color)

    // center line
    centerLine()

    // ball
    drawCircle(ball.x,ball.y,ball.radius,ball.color)

    // scores of computer and user
    drawText(com.score,20,canvas.height/2 - 30)
    drawText(user.score,20,canvas.height/2  + 50)
}

render()