const cursorFollower = document.querySelector(".cursorFollower")
const cursorFollowerDot = document.querySelector(".cursorFollowerDot")


var xp = 0,
    mouseX = 0;
var yp = 0,
    mouseY = 0;
var xpDot = 0,
    mouseX = 0;
var ypDot = 0,
    mouseY = 0;


addEventListener("mousemove", (e) => {
    const { clientX, clientY } = e

    mouseX = clientX
    mouseY = clientY

})

function animate() {
    xp += (mouseX - xp) / 15;
    yp += (mouseY - yp) / 15;

    xpDot += (mouseX - xpDot) / 25;
    ypDot += (mouseY - ypDot) / 25;

    cursorFollower.style.transform = `translate(-50%, -50%) translate(${xp}px,${yp}px)`
    cursorFollowerDot.style.transform = `translate(-50%, -50%) translate(${xpDot}px,${ypDot}px)`

    requestAnimationFrame(animate)

}

animate()


