import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [minutes, setMinutes] = useState(5)
  const [seconds, setSeconds] = useState(0)
  const [totalSeconds, setTotalSeconds] = useState(300)
  const [isRunning, setIsRunning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (isRunning && totalSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds((prev) => prev - 1)
      }, 1000)
    } else if (totalSeconds === 0) {
      setIsRunning(false)
      setIsPaused(false)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, totalSeconds])

  const handleStart = () => {
    const total = minutes * 60 + seconds
    if (total > 0) {
      setTotalSeconds(total)
      setIsRunning(true)
      setIsPaused(false)
    }
  }

  const handlePause = () => {
    setIsRunning(false)
    setIsPaused(true)
  }

  const handleResume = () => {
    setIsRunning(true)
    setIsPaused(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setIsPaused(false)
    setTotalSeconds(minutes * 60 + seconds)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const displayMinutes = Math.floor(totalSeconds / 60)
  const displaySeconds = totalSeconds % 60

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>倒计时器</h1>
      <div className="card">
        <div className="timer-display">
          <div className="time-large">
            {formatTime(totalSeconds)}
          </div>
          {totalSeconds === 0 && !isRunning && (
            <div className="time-up">时间到！</div>
          )}
        </div>

        {!isRunning && !isPaused && (
          <div className="time-input">
            <div className="input-group">
              <label>分钟：</label>
              <input
                type="number"
                min="0"
                max="99"
                value={minutes}
                onChange={(e) => setMinutes(Math.max(0, Math.min(99, parseInt(e.target.value) || 0)))}
                disabled={isRunning}
              />
            </div>
            <div className="input-group">
              <label>秒：</label>
              <input
                type="number"
                min="0"
                max="59"
                value={seconds}
                onChange={(e) => setSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                disabled={isRunning}
              />
            </div>
          </div>
        )}

        <div className="button-group">
          {!isRunning && !isPaused && (
            <button onClick={handleStart} className="btn btn-start">
              开始
            </button>
          )}
          {isRunning && (
            <button onClick={handlePause} className="btn btn-pause">
              暂停
            </button>
          )}
          {isPaused && (
            <button onClick={handleResume} className="btn btn-resume">
              继续
            </button>
          )}
          <button onClick={handleReset} className="btn btn-reset">
            重置
          </button>
        </div>
      </div>
      <p className="read-the-docs">
        设置时间后点击开始按钮启动倒计时
      </p>
    </>
  )
}

export default App
