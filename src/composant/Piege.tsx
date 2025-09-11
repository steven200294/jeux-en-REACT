import { useState, useEffect } from 'react'

interface PiegeProps {
  onPositionUpdate?: (positions: number[]) => void
}

export default function Piege({ onPositionUpdate }: PiegeProps) {
  const [rotationAngle, setRotationAngle] = useState(0)
  const [Position, setPosition] = useState(0)
  
  // Animation de rotation 
  useEffect(() => {
    const rotateAnimation = () => {
      setRotationAngle(prev => (prev + 8) % 360)  // Augmenté de +2 à +8 pour rotation plus rapide
    }
    
    const rotationInterval = setInterval(rotateAnimation, 50)
    return () => clearInterval(rotationInterval)
  }, [])


  useEffect(() => {
    const animer = () => {
      setPosition(prev => {
        if (prev <= -800) {  // Si sort de l'écran
          return 0  // Revient au début
        }
        return prev - 6  // Vitesse encore plus rapide
      })
    }
    
    const interval = setInterval(animer, 50)
    return () => clearInterval(interval)
  }, [])

  // Signaler les positions des pièges à App.tsx
  useEffect(() => {
    if (onPositionUpdate) {
      const piegePositions = [
        220 + Position,   // Piège 1
        540 + Position,   // Piège 2 
        820 + Position,   // Piège 3
        1270 + Position,  // Piège 4
        1530 + Position,  // Piège 5
        1870 + Position,  // Piège 6
        2070 + Position,  // Piège 7
        2450 + Position,  // Piège 8
        2770 + Position   // Piège 9
      ]
      onPositionUpdate(piegePositions)
    }
  }, [Position, onPositionUpdate])

  return (
    <div 
      className="absolute bottom-100 left-0 flex items-end"
      style={{ transform: `translateX(${Position}px)`, width: '3800px' }}
    >
       {/* Zone de départ libre */}
       <div style={{ width: '220px' }}></div>

       {/* Piège 1 - Position 1 */}
       <div className="flex flex-col items-center relative">
         {/* Zone de collision invisible */}
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="1"
         ></div>
         <img  
           src="./src/IMG/piege1.png"  
           alt="Piège 1" 
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

       <div style={{ width: '320px' }}></div>
      
      
       <div className="flex flex-col relative  top-[120px] items-center">
         {/* Zone de collision invisible */}
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="2"
         ></div>
         <img  src="./src/IMG/piege2.png" alt="Piège 2" className="h-32 w-auto" />
       </div>

       <div style={{ width: '280px' }}></div>
      
    
       <div className="flex flex-col items-center relative">
         {/* Zone de collision invisible */}
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="3"
         ></div>
         <img   
           src="./src/IMG/piege1.png"     
           alt="Piège 1"   
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

   
       <div style={{ width: '450px' }}></div>

    
       <div className="flex flex-col items-center relative">
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="4"
         ></div>
         <img  src="./src/IMG/piege2.png" alt="Piège 2" className="h-32 w-auto" />
       </div>

    
       <div style={{ width: '260px' }}></div>

       {/* Piège 1 - Position 5 */}
       <div className="flex flex-col  relative  top-[-180px]     items-center">
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="5"
         ></div>
         <img   
           src="./src/IMG/piege1.png"     
           alt="Piège 1"   
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

      
       <div style={{ width: '340px' }}></div>
      
    
       <div className="flex flex-col items-center relative">
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="6"
         ></div>
         <img   
           src="./src/IMG/piege1.png"     
           alt="Piège 1"   
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

       
       <div style={{ width: '200px' }}></div>

     
       <div className="flex flex-col items-center relative">
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="7"
         ></div>
         <img  src="./src/IMG/piege2.png" alt="Piège 2" className="h-32 w-auto" />
       </div>

    
       <div style={{ width: '380px' }}></div>

    
       <div className="flex flex-col items-center relative">
         <div 
           className="absolute bottom-0 w-20 h-32 opacity-0 z-10"
           data-piege="8"
         ></div>
         <img  
           src="./src/IMG/piege1.png"   
           alt="Piège 1"    
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }} 
         />
       </div>

       
       <div style={{ width: '320px' }}></div>
    </div>
  )
}