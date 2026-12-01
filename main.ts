input.onButtonPressed(Button.A, function () {
    record.startRecording(record.BlockingState.Blocking)
    record.playAudio(record.BlockingState.Blocking)
})
input.onButtonPressed(Button.B, function () {
    record.playAudio(record.BlockingState.Blocking)
})
basic.forever(function () {
    basic.showString("MIKROFON")
})
