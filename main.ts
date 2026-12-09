input.onButtonPressed(Button.A, function () {
    警告門檻 += -1
    basic.showNumber(警告門檻)
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(溫度)
})
input.onButtonPressed(Button.B, function () {
    警告門檻 += 1
    basic.showNumber(警告門檻)
})
let 溫度 = 0
let 警告門檻 = 0
KSRobot_IOT.Wifi_setup(
SerialPin.P15,
SerialPin.P8,
"Kai",
"00000000",
KSRobot_IOT.IOT_Config.STATION
)
let strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
strip.setBrightness(40)
strip.showColor(neopixel.colors(NeoPixelColors.Blue))
警告門檻 = 32
let 警告狀態 = 0
basic.forever(function () {
    if (KSRobot_IOT.Wifi_Connection()) {
        basic.showString(KSRobot_IOT.Get_IP())
    }
})
basic.forever(function () {
    溫度 = input.temperature()
    if (警告門檻 <= 溫度) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Red))
        警告狀態 = 1
    } else if (警告門檻 - 2 <= 溫度) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Yellow))
        警告狀態 = 0
    } else {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Green))
        警告狀態 = 0
    }
    strip.show()
    basic.pause(200)
})
basic.forever(function () {
    basic.pause(500)
    if (KSRobot_IOT.Wifi_Connection()) {
        KSRobot_IOT.ThingSpeak_set(
        "kpi",
        溫度,
        警告門檻
        )
    }
})
