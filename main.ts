radio.onReceivedNumber(function (receivedNumber) {
    basic.showString("" + (receivedNumber))
    if (true) {
        radio.sendString("Danke")
    }
})
input.onButtonEvent(Button.A, input.buttonEventValue(ButtonEvent.Down), function () {
    radio.sendString("Hallo")
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . #
        . # . # .
        . . # . .
        `)
    basic.pause(2000)
    basic.clearScreen()
})
input.onButtonEvent(Button.B, input.buttonEventValue(ButtonEvent.Down), function () {
    radio.sendString("Juhu")
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . #
        . # . # .
        . . # . .
        `)
    basic.pause(2000)
    basic.clearScreen()
})
radio.setGroup(5)
