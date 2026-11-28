// Soothing, lush Indian wedding soundscape using Web Audio API:
// Warm Bansuri-style flute + gentle Santoor/harp plucks + soft Tanpura pad + stereo delay reverb.
// Zero harsh waveforms; starts strictly on user tap.

class TempleAudioPlayer {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.reverbSend = null
    this.isMuted = false
    this.isPlaying = false
    this.melodyTimer = null
    this.bellTimer = null
  }

  start() {
    if (this.isPlaying) return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    this.ctx = new AudioCtx()
    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
    }

    this.masterGain = this.ctx.createGain()
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime)
    this.masterGain.gain.exponentialRampToValueAtTime(0.22, this.ctx.currentTime + 2.0)
    this.masterGain.connect(this.ctx.destination)

    // Lush feedback delay network for warm temple hall ambience
    this.reverbSend = this.ctx.createGain()
    this.reverbSend.gain.value = 0.35

    const delay1 = this.ctx.createDelay()
    delay1.delayTime.value = 0.32
    const delay2 = this.ctx.createDelay()
    delay2.delayTime.value = 0.48
    const feedback = this.ctx.createGain()
    feedback.gain.value = 0.38
    const dampFilter = this.ctx.createBiquadFilter()
    dampFilter.type = 'lowpass'
    dampFilter.frequency.value = 1800

    this.reverbSend.connect(delay1)
    delay1.connect(dampFilter)
    dampFilter.connect(delay2)
    delay2.connect(feedback)
    feedback.connect(delay1)
    delay1.connect(this.masterGain)
    delay2.connect(this.masterGain)

    this.startWarmPad()
    this.startBansuriMelody()
    this.isPlaying = true
  }

  startWarmPad() {
    // Soft, warm tanpura drone (D3, A3, D4) using pure sine + filtered triangle
    const notes = [
      { freq: 146.83, vol: 0.14 },
      { freq: 220.0, vol: 0.08 },
      { freq: 293.66, vol: 0.06 },
    ]
    notes.forEach(({ freq, vol }) => {
      const osc = this.ctx.createOscillator()
      const filter = this.ctx.createBiquadFilter()
      const gain = this.ctx.createGain()

      osc.type = 'sine'
      osc.frequency.value = freq

      filter.type = 'lowpass'
      filter.frequency.value = 600

      gain.gain.value = vol
      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.masterGain)
      osc.start()
    })
  }

  playFluteNote(freq, duration) {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime

    // Main warm sine + subtle 2nd harmonic for airy bansuri tone
    const osc1 = this.ctx.createOscillator()
    const osc2 = this.ctx.createOscillator()
    const lfo = this.ctx.createOscillator()
    const lfoGain = this.ctx.createGain()
    const filter = this.ctx.createBiquadFilter()
    const gain = this.ctx.createGain()

    osc1.type = 'sine'
    osc2.type = 'triangle'

    // Gentle meend (glide) into the note
    osc1.frequency.setValueAtTime(freq * 0.96, now)
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.18)
    osc2.frequency.setValueAtTime(freq * 2, now)

    // Subtle vibrato
    lfo.frequency.value = 4.5
    lfoGain.gain.value = 2.2
    lfo.connect(lfoGain)
    lfoGain.connect(osc1.frequency)

    filter.type = 'lowpass'
    filter.frequency.value = 1400

    const subGain = this.ctx.createGain()
    subGain.gain.value = 0.08

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.22, now + 0.28)
    gain.gain.setValueAtTime(0.2, now + duration * 0.65)
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration)

    osc1.connect(filter)
    osc2.connect(subGain)
    subGain.connect(filter)
    filter.connect(gain)
    gain.connect(this.masterGain)
    gain.connect(this.reverbSend)

    lfo.start(now)
    osc1.start(now)
    osc2.start(now)

    const stopAt = now + duration + 0.1
    lfo.stop(stopAt)
    osc1.stop(stopAt)
    osc2.stop(stopAt)
  }

  playSantoorPluck(freq) {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime

    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8)

    osc.connect(gain)
    gain.connect(this.masterGain)
    gain.connect(this.reverbSend)

    osc.start(now)
    osc.stop(now + 1.9)
  }

  startBansuriMelody() {
    // Soothing Raga Mohanam / Bhupali wedding phrase (D4, E4, F#4, A4, B4, D5)
    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33]
    const phrases = [
      [0, 1, 2, 3, 4, 3, 2, 1],
      [2, 3, 4, 5, 4, 3, 2, 0],
      [3, 4, 5, 4, 3, 2, 1, 0],
    ]
    let pIdx = 0
    let nIdx = 0

    const scheduleNext = () => {
      if (!this.ctx) return
      const phrase = phrases[pIdx % phrases.length]
      const noteFreq = scale[phrase[nIdx]]
      const isPhraseEnd = nIdx === phrase.length - 1
      const dur = isPhraseEnd ? 2.4 : 1.35

      this.playFluteNote(noteFreq, dur)

      // Soft santoor accompaniment on alternate beats
      if (nIdx % 2 === 0) {
        this.playSantoorPluck(noteFreq * 2)
      }

      nIdx++
      if (nIdx >= phrase.length) {
        nIdx = 0
        pIdx++
      }

      this.melodyTimer = setTimeout(scheduleNext, (isPhraseEnd ? 2.6 : 1.25) * 1000)
    }

    scheduleNext()
  }

  toggleMute() {
    if (!this.ctx || !this.masterGain) return false
    this.isMuted = !this.isMuted
    const target = this.isMuted ? 0.0001 : 0.22
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.2)
    return this.isMuted
  }

  stop() {
    if (this.melodyTimer) clearTimeout(this.melodyTimer)
    if (this.bellTimer) clearTimeout(this.bellTimer)
    if (this.ctx) {
      this.ctx.close().catch(() => {})
      this.ctx = null
    }
    this.isPlaying = false
  }
}

export const templeAudio = new TempleAudioPlayer()
