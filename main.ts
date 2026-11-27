input.onButtonPressed(Button.A, function () {
    getal += -1
    basic.showNumber(getal)
})
input.onButtonPressed(Button.B, function () {
    getal += 1
    basic.showNumber(getal)
})
let getal = 0
getal = 0
basic.forever(function () {
    basic.showNumber(getal)
})
