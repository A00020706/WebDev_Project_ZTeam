let targetMouseX = 0;
let targetMouseY = 0;

let followDistance = 200;
let mouseX = 0;
let velY = 0;

let mouseElement = null;

function lerp(min, max, t) {
    let diff = max - min;
    return min + (diff * t);
}

window.onload = function() {
    mouseElement = document.getElementById("mouse-follow");

    setInterval(() => {
        
        let mouseOffsetX = mouseX - targetMouseX;
        let diffX = Math.abs(mouseX - targetMouseX);
        let mouseDir = mouseOffsetX / diffX;

        if(diffX > followDistance) {
            if(mouseOffsetX > 0) {
                mouseX -= 5;
            }
            else {
                mouseX += 5;
            }
        }


        if(mouseOffsetX > 0) {
            console.log("left");
            if(diffX > followDistance) {
                mouseElement.style.backgroundImage = "url('images/cat-left-walk.png')";
            }
            else {
                mouseElement.style.backgroundImage = "url('images/cat-left.png')";
            }

        }
        else {
            console.log("right");

            if(diffX > followDistance) {
                mouseElement.style.backgroundImage = "url('images/cat-right-walk.png')";
            }
            else {
                mouseElement.style.backgroundImage = "url('images/cat-right.png')";
            }

        }


        //mouseX = lerp(mouseX, targetMouseX, 0.01);

        mouseElement.style.left = mouseX + "px";
    }, 10);
}

window.onmousemove = function(e) {
    targetMouseX = e.clientX;
    targetMouseY = e.clientY;
}
