const ZONE_HDS = 'Courbevoie, Neuilly-sur-Seine, Levallois-Perret, Puteaux, Nanterre, La Garenne-Colombes, Bois-Colombes, Asnières-sur-Seine, La Défense'

const links = {
  auto:    { label: 'Nettoyage auto',        to: '/nettoyage-auto-domicile-courbevoie' },
  canape:  { label: 'Nettoyage canapé',      to: '/nettoyage-canape-domicile-courbevoie' },
  matelas: { label: 'Nettoyage matelas',     to: '/nettoyage-matelas-domicile-courbevoie' },
  chantier:{ label: 'Fin de chantier',       to: '/nettoyage-fin-de-chantier-courbevoie' },
}
const others = (k) => Object.entries(links).filter(([key]) => key !== k).map(([, v]) => v)

export const AUTO = {
  path: '/nettoyage-auto-domicile-courbevoie',
  seoTitle: 'Nettoyage intérieur voiture à domicile Courbevoie dès 90€ | Klin Studio',
  description: 'Nettoyage intérieur auto à domicile à Courbevoie, Neuilly, Levallois et Puteaux. Aspiration, sièges shampouinés, vitres sans trace. Dès 90€, paiement après le travail.',
  eyebrow: 'Nettoyage auto · Courbevoie',
  h1: 'Nettoyage intérieur voiture à domicile',
  h1Accent: 'à Courbevoie',
  priceFrom: 90,
  intro: "Klin Studio vient chez vous ou sur votre lieu de travail à Courbevoie, Neuilly, Levallois et Puteaux avec tout le matériel. Plus besoin d'aller en garage : vous retrouvez un habitacle propre, sans odeur, en 2 à 3 heures.",
  sections: [{
    title: 'Pourquoi faire nettoyer son auto à Courbevoie ?',
    paragraphs: [
      "Entre les trajets quotidiens vers La Défense, les embouteillages et la vie de famille, l'intérieur d'un véhicule accumule poussière, taches de café, miettes et odeurs. Un nettoyage professionnel remet l'habitacle à neuf sans que vous bougiez de chez vous.",
      "Klin Studio utilise l'injection-extraction pour déloger la saleté incrustée dans les sièges, moquettes et tapis, là où l'aspirateur classique ne va pas. Le résultat est visible immédiatement.",
    ],
  }],
  checklistTitle: "Ce qu'on fait lors d'un nettoyage auto à domicile",
  checklist: [
    "Aspiration complète de l'habitacle, des sièges et du coffre",
    'Dépoussiérage et dégraissage des plastiques (tableau de bord, portières, console)',
    'Protection anti-UV et antistatique des plastiques',
    'Vitres intérieures et rétroviseurs sans trace',
    'Formule Premium : sièges et tapis shampouinés par injection-extraction',
    "Parfum d'habitacle à la fin de l'intervention",
  ],
  priceTitle: 'Tarifs du nettoyage auto à Courbevoie',
  prices: [
    { label: 'Formule Essentielle (environ 2h)', price: '90€' },
    { label: 'Formule Premium avec shampouinage (environ 3h)', price: '120€' },
    { label: 'Supplément 4×4 / SUV / 7 places', price: '+15€' },
  ],
  priceNote: "Paiement sur place après l'intervention, aucun acompte. Prévoir une prise électrique standard à moins de 40 m du véhicule.",
  zone: `Nous intervenons à ${ZONE_HDS} et sur demande dans toute l'Île-de-France.`,
  faqs: [
    { q: 'Combien coûte le nettoyage intérieur d\'une voiture à Courbevoie ?', a: "90€ pour la formule Essentielle (environ 2h) et 120€ pour la formule Premium avec shampouinage des sièges et tapis (environ 3h). +15€ pour un 4×4, SUV ou 7 places. Paiement après l'intervention." },
    { q: 'Puis-je réutiliser ma voiture tout de suite ?', a: "Oui après la formule Essentielle. Après la formule Premium, comptez 2 à 4h de séchage pour les sièges." },
    { q: 'Où intervenez-vous ?', a: "À votre domicile, sur votre lieu de travail ou sur un parking, tant qu'une prise électrique est accessible à moins de 40 m." },
  ],
  related: others('auto'),
}

export const CANAPE = {
  path: '/nettoyage-canape-domicile-courbevoie',
  seoTitle: 'Nettoyage canapé à domicile Courbevoie dès 40€ | Klin Studio',
  description: 'Nettoyage de canapé et fauteuil à domicile à Courbevoie, Neuilly et Levallois. Injection-extraction, taches et acariens éliminés. Dès 40€, paiement après le travail.',
  eyebrow: 'Nettoyage canapé · Courbevoie',
  h1: 'Nettoyage canapé à domicile',
  h1Accent: 'à Courbevoie',
  priceFrom: 40,
  intro: "On se déplace chez vous à Courbevoie, Neuilly, Levallois et Puteaux pour nettoyer canapés, fauteuils et chaises en tissu. Pas de transport, pas de meuble à déplacer : on repart quand c'est propre.",
  sections: [{
    title: 'Un nettoyage en profondeur, pas juste en surface',
    paragraphs: [
      "Un canapé s'use vite : taches d'usage, odeurs, acariens dans les fibres. Un produit du commerce n'agit qu'en surface. L'injection-extraction envoie une solution nettoyante dans le tissu puis la ré-aspire avec la saleté.",
      "On intervient à Courbevoie et dans tout le secteur de La Défense avec la machine, les produits professionnels et un aspirateur haute puissance.",
    ],
  }],
  checklistTitle: 'Ce que comprend le nettoyage',
  checklist: [
    'Aspiration haute puissance du canapé',
    'Brossage pour décoller la saleté incrustée',
    'Injection-extraction avec produits professionnels adaptés aux fibres',
    'Élimination des taches, odeurs et acariens',
    'Vérification du résultat avec vous sur place',
  ],
  priceTitle: 'Tarifs du nettoyage de canapé à Courbevoie',
  prices: [
    { label: 'Fauteuil 1 place', price: '40€' },
    { label: 'Canapé 2 places', price: '60€' },
    { label: 'Canapé 3 places', price: '80€' },
    { label: "Canapé d'angle (4-5 places)", price: '110€' },
    { label: 'Canapé panoramique / en U (6+)', price: '140€' },
    { label: 'Chaises en tissu', price: '~10€ / chaise' },
  ],
  priceNote: 'Séchage de 7 à 8h, fenêtres ouvertes. Envoyez une photo de votre canapé après réservation pour valider le tarif exact.',
  zone: `Nous intervenons à ${ZONE_HDS} et dans toute l'Île-de-France.`,
  faqs: [
    { q: 'Combien coûte le nettoyage d\'un canapé 3 places ?', a: '80€ pour un canapé 3 places, 60€ pour 2 places, 110€ pour un canapé d\'angle. Paiement sur place après le travail.' },
    { q: 'Combien de temps pour que le canapé sèche ?', a: "Comptez 7 à 8h en laissant les fenêtres ouvertes." },
    { q: 'Tous les tissus sont-ils acceptés ?', a: "Envoyez-nous une photo du canapé et de son étiquette d'entretien après la réservation : nous validons le traitement et le tarif avant l'intervention." },
  ],
  related: others('canape'),
}

export const MATELAS = {
  path: '/nettoyage-matelas-domicile-courbevoie',
  seoTitle: 'Nettoyage matelas à domicile Courbevoie dès 40€ | Klin Studio',
  description: 'Nettoyage de matelas et tapis à domicile à Courbevoie, Neuilly et Levallois. Anti-acariens, taches de transpiration éliminées. Matelas dès 40€, tapis dès 30€.',
  eyebrow: 'Nettoyage matelas · Courbevoie',
  h1: 'Nettoyage matelas à domicile',
  h1Accent: 'à Courbevoie',
  priceFrom: 30,
  intro: "Taches, transpiration, acariens : on désinfecte votre matelas ou votre tapis chez vous à Courbevoie et dans les Hauts-de-Seine, en 45 minutes environ.",
  sections: [{
    title: 'Pourquoi nettoyer son matelas ?',
    paragraphs: [
      "Au fil des années, un matelas accumule transpiration, peaux mortes et acariens, qui favorisent allergies et gêne respiratoire. Le dépoussiérage en surface ne suffit pas : il faut aller chercher la saleté dans la matière.",
      "Klin Studio combine détachage ciblé et injection-extraction pour extraire taches, odeurs et allergènes, avec des produits professionnels adaptés aux textiles.",
    ],
  }],
  checklistTitle: "Ce qu'on fait lors du nettoyage",
  checklist: [
    'Aspiration haute puissance recto / verso',
    'Détachage ciblé des taches de transpiration et autres',
    'Shampouinage par injection-extraction',
    'Élimination des acariens, bactéries et mauvaises odeurs',
  ],
  priceTitle: 'Tarifs matelas & tapis à Courbevoie',
  prices: [
    { label: 'Tapis (selon taille)', price: 'Dès 30€' },
    { label: 'Matelas 90 cm', price: '40€' },
    { label: 'Matelas 140 cm', price: '60€' },
    { label: 'Matelas 160-200 cm', price: '80€' },
  ],
  priceNote: "Détachage + shampouinage + désinfection inclus. Compter 10h de séchage au maximum avant d'utiliser le matelas.",
  zone: `Nous intervenons à ${ZONE_HDS}, Colombes, Gennevilliers et dans toute l'Île-de-France.`,
  faqs: [
    { q: 'Le nettoyage élimine-t-il les acariens ?', a: "Il en extrait une grande partie ainsi que les allergènes et la saleté profonde. Pour de meilleurs résultats, aérez et laissez sécher 10h au maximum." },
    { q: 'Combien coûte le nettoyage d\'un matelas 140 ?', a: '60€ pour un matelas 140 cm, 40€ pour 90 cm et 80€ de 160 à 200 cm. Paiement sur place après le travail.' },
    { q: 'Peut-on dormir dessus le soir même ?', a: "Oui, si l'intervention a lieu le matin : comptez 10h de séchage au maximum, fenêtres ouvertes." },
  ],
  related: others('matelas'),
}

export const CHANTIER = {
  path: '/nettoyage-fin-de-chantier-courbevoie',
  seoTitle: 'Nettoyage fin de chantier Courbevoie, devis gratuit | Klin Studio',
  description: 'Nettoyage après travaux à Courbevoie, La Défense et Hauts-de-Seine : poussière de plâtre, vitres, sols, sanitaires. Devis gratuit par WhatsApp.',
  eyebrow: 'Fin de chantier · Courbevoie',
  h1: 'Nettoyage fin de chantier',
  h1Accent: 'à Courbevoie',
  intro: "Après rénovation, peinture ou pose de cuisine, on remet votre logement ou local en état d'être livré ou habité. Devis gratuit sur photos.",
  sections: [{
    title: 'Nettoyage après travaux à Courbevoie',
    paragraphs: [
      "Après des travaux, la poussière de plâtre s'infiltre partout, les vitres sont couvertes de projections et les sols de résidus. Un nettoyage de fin de chantier remet le bien à l'état livrable en une seule intervention.",
      "Nous intervenons dans les appartements, maisons et locaux professionnels de Courbevoie et du secteur La Défense.",
    ],
  }],
  checklistTitle: 'Ce qu\'on fait lors du nettoyage fin de chantier',
  checklist: [
    'Dépoussiérage complet des surfaces (murs, plafonds, rebords)',
    'Élimination des résidus de plâtre, de peinture et de colle',
    'Vitres, fenêtres et encadrements',
    'Aspiration et lavage des sols (carrelage, parquet, béton)',
    'Dégraissage des plans de travail et équipements',
    'Sanitaires et espaces humides',
  ],
  priceTitle: 'Tarif fin de chantier à Courbevoie',
  prices: null,
  priceNote: "Le tarif dépend de la surface, du type de travaux et de l'état après chantier. Envoyez quelques photos par WhatsApp : devis gratuit, sans engagement.",
  whatsappQuote: true,
  zone: `Nous intervenons à ${ZONE_HDS}, Suresnes, Rueil-Malmaison et dans toute l'Île-de-France.`,
  faqs: [
    { q: 'Comment obtenir un devis ?', a: "Envoyez-nous des photos et la surface par WhatsApp. Le devis est gratuit et sans engagement." },
    { q: 'Intervenez-vous sur des locaux professionnels ?', a: "Oui : appartements, maisons, bureaux et commerces à Courbevoie, La Défense et alentours." },
  ],
  related: others('chantier'),
}
