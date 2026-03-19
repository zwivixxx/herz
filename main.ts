radio.onReceivedNumber(function (receivedNumber) {
    basic.showString("" + (receivedNumber))
})
input.onButtonEvent(Button.A, input.buttonEventValue(ButtonEvent.Down), function () {
    radio.sendString("Hallo")
})
radio.setGroup(5)
