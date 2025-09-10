# 🎮 Jeu en REACT

Un jeu de plateforme développé en React TypeScript avec Tailwind CSS.

## 📋 Description

Jeu de plateforme où le joueur doit éviter les pièges en sautant. Le jeu comprend :
- Système de connexion avec validation TypeScript
- Gestion des vies (3 cœurs)
- Personnage animé avec contrôles clavier
- Stockage des données joueur (localStorage)
- Interface responsive avec Tailwind CSS

## 🚀 Installation

### Prérequis
- Node.js (version 16 ou plus récente)
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet**
```bash
git clone https://github.com/steven200294/jeux-en-REACT.git
cd jeux-en-REACT
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le projet**
```bash
npm run dev
```

4. **Ouvrir dans le navigateur**
Le jeu sera accessible à l'adresse : `http://localhost:5173`

## 🎯 Comment jouer

1. **Page de connexion** : Entrez votre prénom et âge
2. **Contrôles** :
   - `Espace` : Sauter
   - `Flèches directionnelles` : Se déplacer
3. **Objectif** : Éviter les pièges pour conserver vos 3 vies

## 🛠️ Technologies utilisées

- **React 18** - Framework frontend
- **TypeScript** - Typage statique
- **Tailwind CSS** - Framework CSS
- **Vite** - Build tool
- **React Router** - Navigation

## 📁 Structure du projet

```
src/
├── Pages/
│   ├── connexion.tsx    # Page de connexion avec validation
│   └── replay.tsx       # Page de fin de jeu
├── composant/
│   ├── Personnage.tsx   # Composant du joueur
│   ├── Piege.tsx        # Gestion des pièges
│   ├── vie.tsx          # Affichage des vies
│   ├── nuage.tsx        # Décor nuages
│   └── info.tsx         # Infos joueur (async)
├── IMG/                 # Assets images
└── App.tsx             # Composant principal du jeu
```

## 🔧 Scripts disponibles

- `npm run dev` - Lancer en mode développement
- `npm run build` - Build de production
- `npm run preview` - Prévisualiser le build

## 👨‍💻 Auteur

**Steven** - Projet étudiant React TypeScript

## 📄 Licence

Ce projet est à des fins éducatives.