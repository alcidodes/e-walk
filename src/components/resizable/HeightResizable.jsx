import { useState, useEffect } from 'react'
import styles from './HeightResizable.module.css'

const HeightResizable = ({ children, defaultHeight, minHeight, maxHeight }) => {
  const [pressed, setPressed] = useState(false)
  const [height, setHeight] = useState(defaultHeight)

  const onMouseDown = (e) => {
    setPressed(true)
    // e.preventDefault()
  }

  useEffect(() => {
    const onMouseMove = (e) => {
      setHeight(getBoundedValue(e.clientY, minHeight, maxHeight))
      e.preventDefault()
    }
    if (pressed) window.addEventListener("mousemove", onMouseMove)
    return () => window.removeEventListener("mousemove", onMouseMove)
  }, [pressed])

  useEffect(() => {
    const onMouseUp = () => setPressed(false)
    window.addEventListener("mouseup", onMouseUp)
    return () => window.removeEventListener("mouseup", onMouseUp)
  }, [])
  
  return (
    <div
      className={styles.resizable}
      style={{ height: `${height}px` }}
      
    >
      {children}
      <button
        className={styles.dragBar}
        onMouseDown={onMouseDown}
      />
    </div>
  )
}

const getBoundedValue = (val, min, max) => {
  if (val < min) return min
  if (val > max) return max
  return val
}

export default HeightResizable
