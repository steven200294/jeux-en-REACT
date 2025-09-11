import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Personnage from './composant/Personnage'
import Nuage from './composant/nuage'
import Piege from './composant/Piege'
import Vie from './composant/vie'
import Info from './composant/info'

export default function App() {
  const navigate = useNavigate()
  const [Position , setPosition] = useState(0)
  const [vies, setVies] = useState(3)
  const [personnageX, setPersonnageX] = useState(0)
  const [personnageY, setPersonnageY] = useState(0)
  const [lastCollisionTime, setLastCollisionTime] = useState(0)
  const [piegePositions, setPiegePositions] = useState<number[]>([])

  // Vérification des collisions
  useEffect(() => {
    // Ne vérifier que si le personnage est au sol (ou très proche) et qu'on a des positions de pièges
    if (personnageY > 10 || piegePositions.length === 0) return;
    
    // Position du personnage au centre de l'écran
    const personnageScreenX = window.innerWidth / 2 + personnageX;
    
    // Vérifier collision avec chaque piège
    for (let i = 0; i < piegePositions.length; i++) {
      const piegeX = piegePositions[i];
      
      // Ignorer les pièges hors écran ou trop loin
      if (piegeX < -150 || piegeX > window.innerWidth + 150) continue;
      
      // Zone de collision du piège (plus petite et plus précise)
      const piegeRect = {
        x: piegeX + 10, // Décalage pour centrer la zone
        width: 40, // Zone de collision réduite
      };
      
      // Zone de collision du personnage (plus petite)
      const personnageRect = {
        x: personnageScreenX - 20, // Centre du personnage
        width: 40,
      };
      
      // Test de collision horizontale uniquement (plus simple et précis)
      const distance = Math.abs((piegeRect.x + piegeRect.width/2) - (personnageRect.x + personnageRect.width/2));
      
      if (distance < 25) { // Distance de collision encore plus réduite
        // Protection contre les collisions multiples (5 secondes pour beaucoup plus de sécurité)
        const now = Date.now();
        if (now - lastCollisionTime > 5000) {
          setVies(prev => Math.max(prev - 1, 0));
          setLastCollisionTime(now);
          console.log(`Collision avec piège ${i + 1} - Distance: ${distance.toFixed(1)}`);
          break;
        }
      }
    }
  }, [personnageX, personnageY, piegePositions, lastCollisionTime])

  // Vérifier si le jeu est terminé (plus de vies)
  useEffect(() => {
    if (vies === 0) {
      navigate('/replay')
    }
  }, [vies, navigate])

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
      className="m-0 p-0 min-h-screen bg-cover bg-center bg-no-repeat bg-fixed relative overflow-hidden"
      style={{
        backgroundImage: "url('./src/IMG/fond-ecran.webp')",
        backgroundAttachment: 'fixed',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      }}
      >
        <div className="fixed bottom-[100px]  left-0 w-full flex" style={{ transform: `translateX(${Position}px)` }}>
          <img  src="./src/IMG/sole.png"  alt="Sole"  className="w-full h-auto" />
          <img  src="./src/IMG/sole.png"  alt="Sole"  className="w-full h-auto" />
          <img  src="./src/IMG/sole.png"  alt="Sole"  className="w-full h-auto" />
          <img  src="./src/IMG/sole.png"  alt="Sole"  className="w-full h-auto" />
        </div>
        
        
        <div className="fixed bottom-[-200px]  left-0 w-full flex" >
          <img  src="./src/IMG/sole.png"  alt="Sole"  className="w-full h-auto" />
        
        </div>



        <Personnage onPositionChange={(x, y) => { setPersonnageX(x); setPersonnageY(y) }} />
        <Piege onPositionUpdate={setPiegePositions} />
        <Nuage />
        <Vie vies={vies} />
        <Info />
       
      </div>
  )
}
