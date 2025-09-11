
import { useNavigate } from 'react-router-dom'
import React from 'react'

export default function Replay(): React.JSX.Element {
  const navigate = useNavigate()

  const rejouer = (): void => {
    navigate('/jeu')
  }

  const retourConnexion = (): void => {
    navigate('/')
  }

  return (
    <div 
      className="m-0 p-0 min-h-screen bg-cover bg-center bg-no-repeat bg-fixed relative overflow-hidden flex items-center justify-center"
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
      <div className="bg-yellow-100 border-4 border-yellow-800 p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-bold text-yellow-800 mb-6">Partie Terminée!</h1>
        
        <div className="flex flex-col gap-4">
          <button 
            onClick={rejouer}
            className="px-6 py-3 text-white font-bold rounded transition-colors"
            style={{ 
              backgroundColor: '#92400e',
              border: 'none'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#78350f'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#92400e'}
          >
            Rejouer
          </button>
          
          <button 
            onClick={retourConnexion}
            className="px-6 py-3 text-white font-bold rounded transition-colors"
            style={{ 
              backgroundColor: '#92400e',
              border: 'none'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#78350f'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#92400e'}
          >
            Retour Connexion
          </button>
        </div>
      </div>
    </div>
  )
}
