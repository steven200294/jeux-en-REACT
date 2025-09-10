import { useState, useEffect } from 'react'
import Personnage from './composant/Personnage'
import Nuage from './composant/nuage'
import Piege from './composant/Piege'
import Vie from './composant/vie'
import Info from './composant/info'

export default function App() {
  const [Position , setPosition] = useState(0)
  const [vies, setVies] = useState(3)
  const [personnageX, setPersonnageX] = useState(0)
  const [personnageY, setPersonnageY] = useState(0)
  const [jeuCommence, setJeuCommence] = useState(false)
  const [peutPerdreVie, setPeutPerdreVie] = useState(true)

  // Commencer le jeu après 3 secondes
  useEffect(() => {
    const timer = setTimeout(() => {
      setJeuCommence(true)
      console.log("Le jeu commence ! Les collisions sont activées.")
    }, 3000) // 3 secondes de délai

    return () => clearTimeout(timer)
  }, [])

  // Collision simple (seulement quand le jeu a commencé)
  useEffect(() => {
    if (!jeuCommence) return

    // Positions des pièges par rapport au défilement
    const piegeX1 = 220 + Position
    const piegeX2 = 540 + Position
    const piegeX3 = 820 + Position
    
    // Position du personnage sur l'écran (centre = 50%)
    const personnageScreenX = window.innerWidth / 2 + personnageX
    
    // Vérifier collision si personnage au sol
    if (personnageY <= 0) {
      if (Math.abs(personnageScreenX - piegeX1) < 100 || 
          Math.abs(personnageScreenX - piegeX2) < 100 || 
          Math.abs(personnageScreenX - piegeX3) < 100) {
        if (vies > 0 && peutPerdreVie) {
          setVies(vies - 1)
          setPeutPerdreVie(false)
          console.log("Collision avec piège!")
          
          // Empêcher de perdre une autre vie pendant 2 secondes
          setTimeout(() => {
            setPeutPerdreVie(true)
          }, 2000)
        }
      }
    }
  }, [personnageX, personnageY, Position, vies, jeuCommence])



  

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
        <Piege />
        <Nuage />
        <Vie vies={vies} />
        <Info />
       
      </div>
  )
}
