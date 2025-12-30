let homeScore = 0;
let guestScore = 0;

function applyStyles(){
    homeScoreEl.classList.remove("leader");
    guestScoreEl.classList.remove("leader");

    if (homeScore>guestScore) {
        homeScoreEl.classList.add("leader");
    } else if (guestScore > homeScore) {
        guestScoreEl.classList.add("leader");
    }
}

let homeScoreEl = document.getElementById("home-el");
let guestScoreEl = document.getElementById("guest-el");




function addHomePoints(points) {
    homeScore += points;
    homeScoreEl.textContent = homeScore

    applyStyles();
}
function addGuestPoints(points){
    guestScore += points;
    guestScoreEl.textContent = guestScore;
   applyStyles();
}

function resetGame() {
    homeScore = 0;
    guestScore = 0;
    homeScoreEl.textContent = 0;
    guestScoreEl.textContent = 0;
    applyStyles();
}
