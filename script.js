let img = document.querySelector("img");
let main = document.querySelector("main");

let cursor = ["cursor/1.png", "cursor/2.png", "cursor/3.png"]

main.addEventListener("mousemove", function (elem) {
    // console.log(x ,y)
    img.style.left = elem.x + "px"
    img.style.top = elem.y + "px"
})

let counnt = 0

setInterval(function () {
    cursor.forEach(function (elem, index) {
        if (counnt === index) {
            img.src = elem
        }
    })
    counnt++

    if (counnt >= cursor.length) {
        counnt = 0;
    }
}, 2000)

