var number;
var numbers = ['1; 2; 3; 4; 5; 6; 7; 8; 9; 10;'];
var stopped = true;
var t;

function change() {
    var random = Math.floor(Math.random() * 6);
    changingnumbers.InnerHTML = number[random];
}

function stopStart() {
    if (stopped) {
        stopped = false;
        t = setInterval(change, 100);
    } else {
        clearInterval(t);
        stopped = true;
    }

}

window.onload = function () {
    changingnumbers = document.getElementById("number");
    stopStart();
}