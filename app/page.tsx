'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

type Scene = 'intro' | 'playing' | 'warning' | 'finale' | 'end'

export default function Home() {
  const [scene, setScene] = useState<Scene>('intro')
  const [monkeyPosition, setMonkeyPosition] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (scene === 'intro') {
      const timer = setTimeout(() => setScene('playing'), 2000)
      return () => clearTimeout(timer)
    }
  }, [scene])

  useEffect(() => {
    if (scene === 'playing') {
      setIsPlaying(true)
      const playTimer = setTimeout(() => {
        setScene('warning')
      }, 4000)

      const moveInterval = setInterval(() => {
        setMonkeyPosition(prev => (prev + 1) % 100)
      }, 50)

      return () => {
        clearTimeout(playTimer)
        clearInterval(moveInterval)
      }
    }
  }, [scene])

  useEffect(() => {
    if (scene === 'warning') {
      setIsPlaying(false)
      const timer = setTimeout(() => setScene('finale'), 3000)
      return () => clearTimeout(timer)
    }
  }, [scene])

  useEffect(() => {
    if (scene === 'finale') {
      const timer = setTimeout(() => setScene('end'), 3000)
      return () => clearTimeout(timer)
    }
  }, [scene])

  const restartStory = () => {
    setScene('intro')
    setMonkeyPosition(0)
    setIsPlaying(false)
  }

  return (
    <main className={styles.container}>
      <div className={styles.stageWrapper}>
        <div className={styles.stage}>
          {/* Background */}
          <div className={styles.background}>
            <div className={styles.sun}></div>
            <div className={styles.ground}></div>
            <div className={styles.tree}></div>
          </div>

          {/* Lion */}
          <div className={`${styles.lion} ${scene === 'finale' ? styles.lionAngry : ''}`}>
            <div className={styles.lionBody}>
              <div className={styles.lionMane}></div>
              <div className={styles.lionFace}>
                <div className={styles.lionEyes}>
                  <div className={styles.eye}></div>
                  <div className={styles.eye}></div>
                </div>
                {scene === 'finale' ? (
                  <div className={styles.lionMouthOpen}>
                    <div className={styles.teeth}></div>
                  </div>
                ) : (
                  <div className={styles.lionMouth}></div>
                )}
              </div>
            </div>
            <div className={`${styles.lionTail} ${isPlaying ? styles.tailShaking : ''}`}>
              <div className={styles.tailTip}></div>
            </div>
          </div>

          {/* Monkey */}
          {scene !== 'finale' && scene !== 'end' && (
            <div
              className={`${styles.monkey} ${isPlaying ? styles.monkeyJumping : ''}`}
              style={{
                transform: isPlaying
                  ? `translateX(${Math.sin(monkeyPosition / 10) * 30}px) translateY(${Math.cos(monkeyPosition / 8) * 20}px)`
                  : 'translateX(0) translateY(0)'
              }}
            >
              <div className={styles.monkeyBody}>
                <div className={styles.monkeyHead}>
                  <div className={styles.monkeyEyes}>
                    <div className={styles.eye}></div>
                    <div className={styles.eye}></div>
                  </div>
                  <div className={styles.monkeyMouth}></div>
                </div>
                <div className={styles.monkeyArms}>
                  <div className={styles.arm}></div>
                  <div className={styles.arm}></div>
                </div>
                <div className={styles.monkeyLegs}>
                  <div className={styles.leg}></div>
                  <div className={styles.leg}></div>
                </div>
              </div>
              <div className={styles.monkeyTail}></div>
            </div>
          )}

          {/* Eaten Monkey Effect */}
          {scene === 'finale' && (
            <div className={styles.eatEffect}>
              <div className={styles.crunchText}>CHOMP!</div>
            </div>
          )}

          {/* Text Overlays */}
          <div className={styles.textOverlay}>
            {scene === 'intro' && (
              <div className={styles.sceneText}>
                <h1>The Monkey and the Lion</h1>
                <p>A cautionary tale...</p>
              </div>
            )}
            {scene === 'playing' && (
              <div className={styles.sceneText}>
                <p className={styles.playText}>The monkey playfully tugs at the lion's tail...</p>
              </div>
            )}
            {scene === 'warning' && (
              <div className={styles.sceneText}>
                <p className={styles.warningText}>The lion grows irritated...</p>
              </div>
            )}
            {scene === 'end' && (
              <div className={styles.sceneText}>
                <h2>The End</h2>
                <p>The monkey learned too late: Don't play with danger!</p>
                <button onClick={restartStory} className={styles.restartButton}>
                  Watch Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
