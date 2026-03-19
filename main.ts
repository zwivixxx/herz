radio.onReceivedNumber(function (receivedNumber) {
    basic.showIcon(IconNames.Heart)
})
input.onButtonEvent(Button.A, input.buttonEventValue(ButtonEvent.Down), function () {
    radio.sendNumber(0)
})
input.onButtonEvent(Button.AB, input.buttonEventValue(ButtonEvent.Down), function () {
    basic.clearScreen()
})
radio.setGroup(5)
