import { useState, useEffect } from 'react'
import * as styles from './HeightResizable.module.css'

const HeightResizable = ({ children, defaultHeight, minHeight, maxHeight }) => {
  const [pressed, setPressed] = useState(false)
  const [height, setHeight] = useState(defaultHeight)

  const onMouseDown = () => {
    setPressed(true)
  }

  const getBoundedValue = (val) => {
    if (val < minHeight) return minHeight
    if (val > maxHeight) return maxHeight
    return val
  }

  useEffect(() => {
    const onMouseMove = (e) => {
      setHeight(getBoundedValue(e.clientY))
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

export default HeightResizable
