// LIVE CLOCK
function showClock() {
    var clock = document.getElementById("clock");
    if (clock != null) {
        var today = new Date();
        clock.innerHTML = today.toLocaleTimeString();
    }
}
showClock();
setInterval(showClock, 1000);

// JAVASCRIPT ANIMATION: change the welcome heading colour.
function changeColor() {
    var heading = document.getElementById("welcomeText");
    if (heading != null) {
        if (heading.style.color == "rgb(107, 39, 55)") {
            heading.style.color = "#A67878";
        } else {
            heading.style.color = "#6B2737";
        }
    }
}
setInterval(changeColor, 1000);
