import { useState, useEffect } from 'react'

export default function nuage() {
const [Position , setPosition] = useState(0)
useEffect(() => {
    const animer = () => {
      setPosition(prev => {
        if (prev <= -800) {  // Si sort de l'écran
          return 0  // Revient au début
        }
        return prev - 1
      })
    }
    
    const interval = setInterval(animer, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute top-[-120px] left-0  flex gap-22" style={{ transform: `translateX(${Position}px)` }}>  
        <img src="./src/IMG/nuage.png" alt="nuage" className="w-full h-auto" />
        <img src="./src/IMG/nuage.png" alt="nuage" className="w-full  relative top-[-40px]  h-auto" />
        <img src="./src/IMG/nuage.png" alt="nuage" className="w-full h-auto" />
        <img src="./src/IMG/nuage.png" alt="nuage" className="w-full  relative top-[-40px]  h-auto" />
        <img src="./src/IMG/nuage.png" alt="nuage" className="w-full  relative top-[-40px]  h-auto" />
        <img src="./src/IMG/nuage.png" alt="nuage" className="w-full h-auto" />

    </div>
  )
}
