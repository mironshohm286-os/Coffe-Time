let site = document.querySelectorAll("#web-site button")
let box = document.getElementById("box-bg")
let closeBtn = document.getElementById("close")


site.forEach((btn) => {
    btn.addEventListener('click', () => {
        box.style.display = "block"
    })
})

closeBtn.addEventListener('click', () => {
    box.style.display = "none"
})