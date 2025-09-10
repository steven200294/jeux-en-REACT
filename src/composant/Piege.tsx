import { useState, useEffect } from 'react'

export default function Piege() {
  const [rotationAngle, setRotationAngle] = useState(0)
  const [Position, setPosition] = useState(0)
  
  // Animation de rotation 
  useEffect(() => {
    const rotateAnimation = () => {
      setRotationAngle(prev => (prev + 2) % 360)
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
        return prev - 1
      })
    }
    
    const interval = setInterval(animer, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div 
      className="absolute bottom-100 left-0 flex items-end"
      style={{ transform: `translateX(${Position}px)`, width: '3800px' }}
    >
       {/* Zone de départ libre */}
       <div style={{ width: '220px' }}></div>

       {/* Piège 1 - Position 1 */}
       <div className="flex flex-col items-center">
         <img  
           src="./src/IMG/piege1.png"  
           alt="Piège 1" 
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

       <div style={{ width: '320px' }}></div>
      
      
       <div className="flex flex-col relative  top-[120px] items-center">
         <img  src="./src/IMG/piege2.png" alt="Piège 2" className="h-32 w-auto" />
       </div>

       <div style={{ width: '280px' }}></div>
      
    
       <div className="flex flex-col items-center">
         <img   
           src="./src/IMG/piege1.png"     
           alt="Piège 1"   
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

   
       <div style={{ width: '450px' }}></div>

    
       <div className="flex flex-col items-center">
         <img  src="./src/IMG/piege2.png" alt="Piège 2" className="h-32 w-auto" />
       </div>

    
       <div style={{ width: '260px' }}></div>

       {/* Piège 1 - Position 5 */}
       <div className="flex flex-col  relative  top-[-180px]     items-center">
         <img   
           src="./src/IMG/piege1.png"     
           alt="Piège 1"   
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

      
       <div style={{ width: '340px' }}></div>
      
    
       <div className="flex flex-col items-center">
         <img   
           src="./src/IMG/piege1.png"     
           alt="Piège 1"   
           className="h-32 w-auto" 
           style={{ transform: `rotate(${rotationAngle}deg)` }}
         />
       </div>

       
       <div style={{ width: '200px' }}></div>

     
       <div className="flex flex-col items-center">
         <img  src="./src/IMG/piege2.png" alt="Piège 2" className="h-32 w-auto" />
       </div>

    
       <div style={{ width: '380px' }}></div>

    
       <div className="flex flex-col items-center">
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