// Modulação de filtro por LFO

/*
Arguments
    control : string | Pattern - Node to modulate. Aliases: c
    subControl : string | Pattern - Sub-control name to append to the control key. Aliases: sc
    rate : number | Pattern - Modulation rate. Aliases: r
    sync : number | Pattern - Tempo-synced modulation rate. Aliases: s
    depth : number | Pattern - Relative modulation depth. Aliases: dep, dr
    depthabs : number | Pattern - Absolute modulation depth. Aliases: da
    dcoffset : number | Pattern - DC offset / bias for the waveform. Aliases: dc
    shape : number | Pattern - Shape index. Aliases: sh
    skew : number | Pattern - Skew amount. Aliases: sk
    curve : number | Pattern - Exponential curve amount. Aliases: cu
    retrig : number | Pattern - If > 0.5, the LFO will retrigger on each event. Aliases: rt
    fxi : number | Pattern - FX index to target
    id : string | Pattern - ID to use for this modulator
*/

setcpm(120/4)

n("<[2 0]*2 [<2 3> -1]*2 [2 -3]*2 [2 -2]*2>/2")
.scale("F#:minor")
.s("square")
.decay(0.3).sustain(0.2)
.lpf(400)
.lfo({
 control: "lpf",
  sync: 2,
  depthabs: slider(260, 0, 2000, 10),
  dc: 0
})
.delay(0.4).delaytime(0.25).delayfeedback(0.6)
.room(0.5).roomsize(4)
._spectrum({height: 300, width: 800})
