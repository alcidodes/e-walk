// Source: https://stackoverflow.com/a/75269362
import { useState, useEffect } from 'react'
import * as styles from './Draggable.module.css'

const Draggable = ({ children }) => {
  const [pressed, setPressed] = useState(false)
  const [pos, setPos] = useState({x: 0, y: 0})
  const [initMousePos, setInitMousePos] = useState({})

  const onMouseDown = (e) => {
    setInitMousePos({ x: e.clientX, y: e.clientY })
    setPressed(true)
    e.preventDefault()
  }

  useEffect(() => {
    const onMouseMove = (e) => {
      setPos(pos => {
          return {
          x: pos.x + e.clientX - initMousePos.x,
          y: pos.y + e.clientY - initMousePos.y
        }
      })
      e.preventDefault()
    }
    if (pressed) window.addEventListener("mousemove", onMouseMove)
    return () => window.removeEventListener("mousemove", onMouseMove)
  }, [pressed, initMousePos])

  useEffect(() => {
    const onMouseUp = () => setPressed(false)
    window.addEventListener("mouseup", onMouseUp)
    return () => window.removeEventListener("mouseup", onMouseUp)
  }, [])
  
  return (
    <div
      className={styles.draggable}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      onMouseDown={onMouseDown}
    >
      {children}
    </div>
  )
}

export default Draggable
