import { IconCar, IconSofa, IconBed, IconBuilding } from '../components/Icons'

/** Source unique des prestations : accueil, page Prestations, devis WhatsApp. */
export const SERVICES = [
  {
    id: 'auto-essentielle', group: 'auto', icon: IconCar, title: 'Auto Essentielle', price: '90€', from: 90, duration: '2h',
    desc: 'Pour un véhicule entretenu : habitacle propre, frais et protégé.',
    features: ['Aspiration habitacle et coffre', 'Plastiques dégraissés, anti-UV et antistatique', 'Vitres intérieures et rétroviseurs sans trace', "Parfum d'habitacle"],
    note: '+15€ pour 4×4, SUV ou 7 places',
    link: '/nettoyage-auto-domicile-courbevoie',
    msg: "la formule Auto Essentielle (90€)",
  },
  {
    id: 'auto-premium', group: 'auto', icon: IconCar, title: 'Auto Premium', price: '120€', from: 120, duration: '3h', featured: true,
    desc: 'Le grand nettoyage : sièges tachés, auréoles, véhicule familial.',
    features: ['Tout le pack Essentielle', 'Sièges shampouinés par injection-extraction', 'Tapis de sol shampouinés', 'Brossage des textiles et seuils de portes'],
    note: '+15€ pour 4×4, SUV ou 7 places · séchage 2 à 4h',
    link: '/nettoyage-auto-domicile-courbevoie',
    msg: "la formule Auto Premium (120€)",
  },
  {
    id: 'canape', group: 'textile', icon: IconSofa, title: 'Canapé & textile', price: 'Dès 40€', from: 40, duration: '45 min',
    desc: 'Taches, odeurs, acariens : on rénove vos canapés et fauteuils.',
    features: ['Fauteuil 40€ · Canapé 2 places 60€', 'Canapé 3 places 80€', "Canapé d'angle 110€", 'Panoramique / en U 140€'],
    note: 'Chaises en tissu ~10€ pièce · séchage 12 à 24h',
    link: '/nettoyage-canape-domicile-courbevoie',
    msg: 'un nettoyage de canapé',
  },
  {
    id: 'matelas', group: 'textile', icon: IconBed, title: 'Matelas & tapis', price: 'Dès 30€', from: 30, duration: '45 min',
    desc: 'Désinfection en profondeur contre acariens et transpiration.',
    features: ['Tapis dès 30€', 'Matelas 90 cm 40€', 'Matelas 140 cm 60€', 'Matelas 160-200 cm 80€'],
    note: "Séchage 24h avant d'utiliser le matelas",
    link: '/nettoyage-matelas-domicile-courbevoie',
    msg: 'un nettoyage de matelas',
  },
  {
    id: 'chantier', group: 'pro', icon: IconBuilding, title: 'Fin de chantier', price: 'Sur devis', duration: 'Variable',
    desc: 'Nettoyage complet après travaux de rénovation ou construction.',
    features: ['Dépoussiérage de toutes les surfaces', 'Résidus de plâtre et de peinture', 'Vitres et encadrements', 'Sols aspirés et lavés'],
    note: 'Devis gratuit selon surface et état',
    link: '/nettoyage-fin-de-chantier-courbevoie',
    msg: 'un nettoyage de fin de chantier',
    quote: true,
  },
]

export const TRAVEL = [
  { range: '0 – 15 km', price: 'Offert', highlight: true },
  { range: '15 – 25 km', price: '+10€' },
  { range: '25 – 40 km', price: '+20€' },
  { range: '+ 40 km', price: 'Sur devis' },
]

export const AUTO_FAQS = [
  { q: "Combien de temps dure l'intervention ?", a: "La formule Essentielle prend environ 2h, la Premium autour de 3h. On reste jusqu'à ce que ce soit propre." },
  { q: 'Puis-je utiliser ma voiture tout de suite après ?', a: "Pour l'Essentielle oui, immédiatement. Pour la Premium (avec shampouinage), les sièges ont besoin de 2 à 4h pour sécher complètement." },
  { q: 'Le déplacement est-il payant ?', a: "Jusqu'à 15 km autour de Courbevoie, le déplacement est offert (Paris, Neuilly, Levallois, Puteaux, Boulogne et proche banlieue). Au-delà : +10€ jusqu'à 25 km, +20€ jusqu'à 40 km, sur devis ensuite." },
  { q: "De quoi avez-vous besoin sur place ?", a: "Juste d'une prise électrique à moins de 40 mètres du véhicule. On apporte tout le reste." },
  { q: 'Sur quels véhicules intervenez-vous ?', a: "Citadines, berlines, breaks, SUV, monospaces, vans. Un supplément de 15€ s'applique pour les 4×4, SUV et 7 places." },
]

export const TEXTILE_FAQS = [
  { q: 'Pourquoi faire nettoyer son canapé par un professionnel ?', a: "L'injection-extraction va chercher la saleté, les acariens et les odeurs en profondeur, là où l'aspirateur ne va pas. Le résultat n'a rien à voir avec un nettoyage en surface." },
  { q: 'Combien de temps pour que le canapé soit sec ?', a: "Entre 12 et 24h selon l'épaisseur du tissu et la température de la pièce. Aérez bien après l'intervention." },
  { q: 'Vous venez à domicile avec le matériel ?', a: "Oui, on se déplace avec tout le matériel. Une prise électrique proche suffit. Votre canapé reste chez vous." },
  { q: 'Le nettoyage fonctionne sur tous les tissus ?', a: "On intervient sur tissu, velours, microfibre et similicuir. Pour le cuir véritable, contactez-nous d'abord pour vérifier la compatibilité." },
]
