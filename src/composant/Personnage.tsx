import { useState, useEffect, useRef } from 'react'

interface PersonnageProps {
  onPositionChange: (x: number, y: number) => void
}

export default function Personnage({ onPositionChange }: PersonnageProps) {
  const [x, setX] = useState(0)
  const [y, setY] = useState(0)
  const [isJumping, setIsJumping] = useState(false)
  const velocityRef = useRef(0) // vitesse verticale
  const requestRef = useRef<number | null>(null)

  const GRAVITY = -1     // force qui tire vers le bas
  const JUMP_FORCE = 45  // force initiale du saut
  const FLOOR = 0        // sol (y = 0)

  // Gestion du clavier
  useEffect(() => {
    const bouger = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'q') {
        setX(prev => {
          const newX = prev - 150
          onPositionChange(newX, y)
          return newX
        })
      }
      if (e.key === 'ArrowRight' || e.key === 'd') {
        setX(prev => {
          const newX = prev + 280
          onPositionChange(newX, y)
          return newX
        })
      }
      if ((e.key === 'ArrowUp' || e.key === 'z') && !isJumping) {
        setIsJumping(true)
        velocityRef.current = JUMP_FORCE
      }
    }

    window.addEventListener('keydown', bouger)
    return () => window.removeEventListener('keydown', bouger)
  }, [isJumping, onPositionChange, y])
  

  // Boucle d'animation (saut)
  useEffect(() => {
    const animate = () => {
      if (isJumping) {
        setY(prev => {
          
          const newY = prev + velocityRef.current
           velocityRef.current += GRAVITY
          if (newY <= FLOOR) {
            setIsJumping(false)
            velocityRef.current = 0
            onPositionChange(x, FLOOR)
            return FLOOR
          }
          onPositionChange(x, newY)
          return newY
        })
      }
      requestRef.current = requestAnimationFrame(animate)
    }

    requestRef.current = requestAnimationFrame(animate)
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current)
    }
  }, [isJumping, onPositionChange, x])

  return (
    <div 
      className="absolute transition-transform"
      style={{
        left: `calc(50% + ${x}px)`,
        bottom: `${230 + y}px`,
        transform: 'translateX(-50%)'
      }}
    >
      <img 
        src="./src/IMG/personnage.png" 
        alt="Personnage" 
        className="h-100 w-auto"
      />
    </div>
  )
}
