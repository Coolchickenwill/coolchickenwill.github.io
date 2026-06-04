const chess = document.getElementById("chess")
const geodash = document.getElementById("geodash")
const wordle = document.getElementById("wordle")

const frame = document.getElementById("frame")

chess.addEventListener("click", function() {
    frame.src = "https://selenite.cc/resources/semag/chess/index.html"
})

geodash.addEventListener("click", function() {
    frame.src = "https://selenite.cc/resources/semag/webdash/index.html"
})

wordle.addEventListener("click", function() {
    frame.src = "https://selenite.cc/resources/semag/wordle/index.html"
})