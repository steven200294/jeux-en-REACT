

interface VieProps {
  vies: number
}

export default function vie({ vies }: VieProps) {
  const coeurs = []
  for (let i = 0; i < vies; i++) {
    coeurs.push(
      <img key={i} src="/src/IMG/coeur.png" alt="coeur" className="w-12 h-12" />
    )
  }

  return (
    <div className="fixed top-4 right-4 z-50 bg-amber-100 border-4 border-amber-800 rounded-lg p-8 flex items-center justify-center gap-4 w-64 h-32">
      {coeurs}
    </div>
  )
}
