enum ActionKind {
    Walking,
    Idle,
    Jumping
}
namespace SpriteKind {
    export const Text = SpriteKind.create()
    export const Ball = SpriteKind.create()
    export const Booth = SpriteKind.create()
    export const Mouse = SpriteKind.create()
    export const Crosshair = SpriteKind.create()
    export const Moon = SpriteKind.create()
}
namespace StatusBarKind {
    export const cool = StatusBarKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(cool_gay, 100, 100)
})
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(gay_2)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let myTextSprite: Sprite = null
    fancyText.setFrame(myTextSprite, assets.image`FIN`)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(cool_gay, 100, 100)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(cool_gay, 100, 100)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    controller.moveSprite(cool_gay, 100, 100)
})
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    cool_gay = miniMenu.createMenu(
    miniMenu.createMenuItem("    p2", assets.image`gay 2`, true),
    miniMenu.createMenuItem("     p3", img`
        .............6666...............
        ..........666667766.6666........
        .........677777777767776........
        ......66667775577757777666......
        .....677666675557557776777666...
        .....67fffff775555577fffff6776..
        ...6666fffff777757777fffff666...
        .666677fffff755757555fffff6776..
        6666777fffff557755755fffff67766.
        .666776fffff777755777fffff767666
        .c67667fffff777775777fffff7766..
        cc77666fffff777777777fffff66666c
        cc76666fffff777777777fffff66776c
        c666677fffff777777777fffff666776
        66667766667776777767767766766666
        ccc76677677776677766767776776ccc
        cc7766776777677677676667767766cc
        .666c676667677766667766666666cc.
        .ccc6667666ffffffffff677666cccc.
        ...ccc77c67ffffffffff6677666ccc.
        ...cc676c77ffffffffff6666c666cc.
        ....c6cc676ffffffffff6c666ccc...
        ....ccccc6cffffffffff6ccc6ccc...
        ......ccccc66c66c66cccccccc.....
        .......cc.cc6c6ccc6cccc.cc......
        ...........cccccccccc...........
        .............feeeeee............
        ............feeeeeefe...........
        .........eeeeefeeeffee..........
        ............ffffeef..ee.........
        ...............fee..............
        ................e...............
        `, true),
    miniMenu.createMenuItem("     p4", img`
        ...............cc...............
        ............ccc65c66............
        ............c6c55c76............
        ...........6cc7557c66...........
        ..........cc77777577c6..........
        .........666c677776cc66.........
        ........c7776c7c67657576........
        ........ccc666c666655666........
        ......c6fff76666677fff6766......
        .....c77fff76676677fff67776.....
        .....cc6fffcc77c677fff66666.....
        ....c676fff6c7c6767fff777766....
        ...cc777fff66667776fff7667c66...
        .666cc66fff66667777fff776677666.
        .67776677c676677777776677677776.
        cc6666ccc67767776777776cc7767666
        c666777667766776c776777c67776c66
        .c6777666ccc667c676cc666667776c.
        .cc6666766666cc66666666776cc666.
        ...66776c666666666677667766cccc.
        ...cc76c6ffffffffffff7667776c...
        ...6cccc6ffffffffffff77c77666...
        ......6ccffffffffffff776cc......
        ........ccc6777c67776cc6........
        ...........cc77c67766...........
        .............6c6666.............
        ............ffeeeef.............
        ..........ffeeeeeeeef...........
        .............feeeffe............
        ..............fef...............
        ..............fef...............
        ...............f................
        `, true)
    )
})
let gay_2: Sprite = null
let cool_gay: Sprite = null
light.setAll("test".length)
game.onUpdate(function () {
    info.setLife(3)
})
game.onUpdate(function () {
	
})
forever(function () {
    light.setAll("RAINBOW".length)
})
forever(function () {
	
})
forever(function () {
	
})
forever(function () {
    gay_2 = sprites.create(assets.image`gay 2`, SpriteKind.Player)
})
forever(function () {
    music.play(music.createSong(assets.song`tree man god boy0`), music.PlaybackMode.UntilDone)
})
forever(function () {
    scene.setBackgroundImage(assets.image`bk1`)
})
forever(function () {
    cool_gay = sprites.create(assets.image`tree man cool gay`, SpriteKind.Player)
})
forever(function () {
	
})
