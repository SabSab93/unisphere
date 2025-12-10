// Données statiques pour la démo

export const features = [
  {
    id: 1,
    icon: '🏫',
    title: 'Campus Virtuel Immersif',
    description: 'Explorez un univers 3D où chaque étudiant crée son avatar et évolue dans un campus virtuel réaliste.'
  },
  {
    id: 2,
    icon: '💬',
    title: 'Espaces Sociaux',
    description: 'Salons d\'étude thématiques, chat en temps réel, collaborations académiques - tout ce qu\'il faut pour rester connecté.'
  },
  {
    id: 3,
    icon: '🧠',
    title: 'Bien-être Mental',
    description: 'Suivi émotionnel continu, suggestions d\'activités, rappels de pause - ton mental avant tout.'
  },
  {
    id: 4,
    icon: '🎉',
    title: 'Événements & Networking',
    description: 'Sessions de coworking virtuel, ateliers, afterworks, rencontres IRL - une vraie vie de campus.'
  },
  {
    id: 5,
    icon: '🎮',
    title: 'Système de Récompenses',
    description: 'Gagne des points, débloque des badges, customise ton avatar avec des cosmétiques exclusifs.'
  },
  {
    id: 6,
    icon: '📊',
    title: 'Dashboard Écoles',
    description: 'Suivi d\'engagement agrégé, métriques de bien-être, rétention étudiants - tout au même endroit.'
  }
];

export const events = [
  {
    id: 1,
    title: 'Session de Coworking Virtuel',
    description: 'Étudie avec tes camarades dans la salle bibliothèque virtuelle',
    type: 'Virtuel',
    date: 'Aujourd\'hui 18h00',
    reward: '+50 points',
    icon: '🤝'
  },
  {
    id: 2,
    title: 'Atelier : Gestion du Stress',
    description: 'Comment maintenir son équilibre en formation à distance',
    type: 'Virtuel',
    date: 'Mercredi 15h00',
    reward: '+75 points',
    icon: '🧘'
  },
  {
    id: 3,
    title: 'Afterwork Étudiant',
    description: 'Rencontre en présentiel avec tes camarades - pizza & jeux',
    type: 'Présentiel',
    date: 'Vendredi 19h30',
    reward: '+100 points',
    icon: '🍕'
  },
  {
    id: 4,
    title: 'Défi Photo : Ton Setup',
    description: 'Partage une photo de ton espace de travail - meilleure photo gagne!',
    type: 'Virtuel',
    date: 'Samedi',
    reward: '+120 points',
    icon: '📸'
  }
];

export const rewards = [
  {
    id: 1,
    name: 'Pull Unisphere',
    description: 'Sweat à capuche officiel de la communauté',
    price: 500,
    icon: '🎽',
    color: '#22c1c3'
  },
  {
    id: 2,
    name: 'Casque Gamer RGB',
    description: 'Accessoire avatar - style gamer futuriste',
    price: 750,
    icon: '🎧',
    color: '#6366f1'
  },
  {
    id: 3,
    name: 'Badge "Assiduité"',
    description: 'Prouve que tu es un étudiant régulier!',
    price: 200,
    icon: '🏆',
    color: '#fbbf24'
  },
  {
    id: 4,
    name: 'Bonnet de Noël Spécial',
    description: 'Accessoire limité édition - collector!',
    price: 300,
    icon: '🎅',
    color: '#f97316'
  }
];

export const emotionEmojis = [
  { mood: 'très-heureux', emoji: '😄', label: 'Très heureux' },
  { mood: 'heureux', emoji: '🙂', label: 'Heureux' },
  { mood: 'neutre', emoji: '😐', label: 'Neutre' },
  { mood: 'triste', emoji: '😔', label: 'Triste' },
  { mood: 'stresse', emoji: '😰', label: 'Stressé' }
];

export const emotionMessages = {
  'très-heureux': 'Excellent ! Partage ta bonne humeur dans le salon social 🎉',
  'heureux': 'Super ! Pourquoi ne pas rejoindre une session de coworking ?',
  'neutre': 'Ça peut aller ! Essaie une pause bien-être ou un atelier.',
  'triste': 'On te comprend... Rejoins une session coworking ou appelle un copain 💙',
  'stresse': 'Respire ! On a des ateliers gestion du stress exprès pour toi 🧘'
};

export const npcMessages = [
  'Salut! Grâce à Unisphere, j\'ai enfin une vraie vie de campus 🎓',
  'Trop cool de ne plus être seul pour bosser ✨',
  'Vous avez fait un super projet avec Unisphere 💡',
  'Je kiff les sessions de coworking virtuel ici!',
  'Les récompenses et badges me motivent grave 🏆'
];

export const problemPoints = [
  {
    icon: '😢',
    title: 'Isolement & Solitude',
    description: 'Les étudiants en distanciel manquent d\'interactions spontanées et d\'une vraie communauté.'
  },
  {
    icon: '📉',
    title: 'Décrochage Académique',
    description: 'Manque de motivation, absence de structure sociale = abandon des études.'
  },
  {
    icon: '⚠️',
    title: 'Mauvaise E-réputation',
    description: 'Les écoles souffrent d\'une image négative : "Formation en ligne = isolant & déprimant".'
  }
];
