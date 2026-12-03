import { useState, useEffect, useCallback, useRef } from 'react'
import LandingScene from './components/LandingScene'
import InvitationPage from './components/InvitationPage'

function App() {
  const [entered, setEntered] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [handoffCover, setHandoffCover] = useState(false)
  const [audioStarted, setAudioStarted] = useState(false)
  const [muted, setMuted] = useState(false)
  const audioRef = useRef(null)
  const userPausedRef = useRef(false)

  const handleEnter = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.6
      const p = audio.play()
      if (p && p.catch) p.catch(() => {})
    }
    setAudioStarted(true)
    setTransitioning(true)
  }, [])

  const handleLandingAnimationEnd = useCallback((event) => {
    if (event.animationName !== 'enterTempleGlide') return

    setHandoffCover(true)
    setEntered(true)
    setTransitioning(false)
    window.scrollTo(0, 0)

    requestAnimationFrame(() => {
      requestAnimationFrame(() => setHandoffCover(false))
    })
  }, [])

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused || audio.muted) {
      userPausedRef.current = false
      audio.muted = false
      audio.play().catch(() => {})
      setMuted(false)
    } else {
      userPausedRef.current = true
      audio.pause()
      setMuted(true)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = entered ? 'auto' : 'hidden'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [entered])

  // Pause music when tab is hidden and resume when visible (unless user muted)
  useEffect(() => {
    const onVis = () => {
      const audio = audioRef.current
      if (!audio || !audioStarted) return
      if (document.hidden) {
        if (!audio.paused) {
          audio.pause()
          audio.dataset.resume = '1'
        }
      } else if (audio.dataset.resume && !userPausedRef.current) {
        delete audio.dataset.resume
        audio.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [audioStarted])

  return (
    <div className="app">
      <audio ref={audioRef} src="/wedding-bgm.mp3" preload="auto" loop />
      {audioStarted && (
        <button
          type="button"
          className="audio-toggle"
          onClick={handleToggleAudio}
          aria-label={muted ? 'Unmute wedding music' : 'Mute wedding music'}
          title={muted ? 'Play music' : 'Mute music'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      )}
      {!entered && (
        <LandingScene
          onEnter={handleEnter}
          onTransitionComplete={handleLandingAnimationEnd}
          transitioning={transitioning}
        />
      )}
      {entered && <InvitationPage />}
      {entered && (
        <div
          className={`invitation-handoff-cover ${handoffCover ? 'invitation-handoff-cover--visible' : ''}`}
          aria-hidden="true"
        />
      )}
    </div>
  )
}

export default App
