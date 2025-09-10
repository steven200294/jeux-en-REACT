

import {  useNavigate } from 'react-router-dom'
import { useState } from 'react'
import React from 'react'

export default function Connexion(): React.JSX.Element {
  const [prenom, setPrenom] = useState<string>('')
  const [age, setAge] = useState<number>()
  const navigate = useNavigate()

  const commencer = (): void => {
    // Vérification simple
    
    if (prenom && age) {
      // Sauvegarder dans le navigateur
      localStorage.setItem('prenom', prenom)
      localStorage.setItem('age', age.toString())
      navigate('/jeu')
    }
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
      <div className="bg-yellow-100 border-4 border-yellow-800 p-8 rounded-lg shadow-lg">
        <div className="flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Prénom" 
            value={prenom}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrenom(e.target.value)}
            className="px-4 py-2 border-2 border-yellow-600 rounded focus:outline-none focus:border-yellow-800"
          />
          <input 
            type="number"  placeholder="Âge"  value={age}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAge(Number(e.target.value))}
            className="px-4 py-2 border-2 border-yellow-600 rounded focus:outline-none focus:border-yellow-800"
          />
          <button 
            onClick={commencer}
            className="px-6 py-2 bg-yellow-600 text-white font-bold rounded hover:bg-yellow-700 transition-colors"
          >
            Commencer
          </button>
        </div>
      </div>
    </div>
  )
}
