export const SITE = {
  name: 'Klin Studio',
  url: 'https://www.klinstudio.fr',
  phone: '07 56 85 27 58',
  phoneHref: 'tel:+33756852758',
  whatsappNumber: '33756852758',
  whatsapp: 'https://wa.me/33756852758',
  instagram: 'https://www.instagram.com/klinstudio.fr',
  tiktok: 'https://www.tiktok.com/@klinstudio.fr',
  googleMaps: 'https://www.google.com/maps/place/Klin+Studio+-+Nettoyage+textile+et+voiture/@48.8932297,2.2513004,20.32z/data=!4m6!3m5!1s0x203eeb03d12ac33d:0x1f6af21227872ea!8m2!3d48.8931779!4d2.2514991!16s%2Fg%2F11n3z1fnvh',
  logo: '/medias/Logo Klin studio.png?v=2',
}

/** Lien WhatsApp avec message pré-rempli. */
export const wa = (text) => `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`

export const CITIES = [
  'Courbevoie', 'Neuilly-sur-Seine', 'Levallois-Perret', 'Puteaux',
  'Nanterre', 'La Garenne-Colombes', 'Asnières-sur-Seine', 'Paris',
]

export const FAQS = [
  {
    q: 'Combien coûte un nettoyage intérieur auto à domicile à Courbevoie ?',
    a: "La formule Essentielle est à 90€ (environ 2h) et la formule Premium, avec shampouinage des sièges par injection-extraction, est à 120€ (environ 3h). Un supplément de 15€ s'applique pour les 4×4, SUV et 7 places. Le règlement se fait sur place, après l'intervention.",
  },
  {
    q: "Comment fonctionne l'injection-extraction ?",
    a: "La machine injecte une solution nettoyante dans les fibres (sièges, moquettes, canapés, matelas), puis la ré-aspire immédiatement avec la saleté, les acariens et les odeurs. C'est plus efficace qu'un shampouinage classique : les fibres sèchent plus vite et le résultat va en profondeur.",
  },
  {
    q: 'Dans quelles villes intervenez-vous ?',
    a: "Principalement à Courbevoie, Neuilly-sur-Seine, Levallois-Perret, Puteaux, Nanterre et dans le secteur de La Défense. Le déplacement est offert jusqu'à 15 km autour de Courbevoie, puis +10€ jusqu'à 25 km et +20€ jusqu'à 40 km.",
  },
  {
    q: "Faut-il être présent pendant l'intervention ?",
    a: "Oui, votre présence est recommandée pour donner accès au véhicule ou au logement. L'intervention dure de 45 minutes (canapé, matelas) à 3h (formule Premium auto).",
  },
  {
    q: 'De quoi avez-vous besoin sur place ?',
    a: "D'une prise électrique standard à moins de 40 mètres. On apporte tout le reste : machine, produits, aspirateur haute puissance. Vous n'avez rien à préparer.",
  },
  {
    q: 'Combien de temps avant de réutiliser mon canapé ou mon matelas ?',
    a: "Comptez 12 à 24h de séchage pour un canapé et 24h pour un matelas. Aérer la pièce après l'intervention accélère le séchage. Pour la voiture, les sièges sèchent en 2 à 4h après la formule Premium.",
  },
  {
    q: 'Comment réserver et quand je paie ?',
    a: "Écrivez-nous sur WhatsApp ou appelez le 07 56 85 27 58 : on vous confirme le tarif et un créneau, en général sous 48h. Le paiement se fait sur place, une fois le travail terminé et validé par vous.",
  },
]
