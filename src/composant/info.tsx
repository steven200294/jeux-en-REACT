import { useState, useEffect } from 'react'

export default function Info() {
  const [prenom, setPrenom] = useState('Chargement...')
  const [age, setAge] = useState('Chargement...')

  const chargerDonnees = async () => {
  
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    
    const prenomStorage = localStorage.getItem('prenom') || 'Inconnu'
    const ageStorage = localStorage.getItem('age') || '0'
    
    setPrenom(prenomStorage)
    setAge(ageStorage)
  }

  useEffect(() => {
    chargerDonnees()
  }, [])

  return (
    <div className="fixed top-4 left-4 z-50 bg-amber-100 border-4 border-amber-800 rounded-lg p-8
    ">
      <h3 className="font-bold text-amber-800">Joueur :</h3>
      <p className="text-amber-700">Prénom : {prenom}</p>
      <p className="text-amber-700">Âge : {age} ans</p>
    </div>
  )
}
