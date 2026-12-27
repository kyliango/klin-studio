import { articleText } from './articleText'
import { localAdvice } from './localAdvice'
import { CHANTIER } from './localPages'
import { SERVICES, AUTO_FAQS } from './services'
import { FAQS, CITIES } from './site'
import { guides } from './guides'

export const promo =
  '−20 % sur le deuxième article textile lors de la même intervention. La remise porte sur le moins cher des deux.'
const sofa = [
  ['Canapé 2 places', 60],
  ['Canapé 3 places', 80],
  ['Canapé d’angle', 110],
  ['Canapé panoramique ou en U', 140],
]
const bed = [
  ['Matelas 90 cm', 40],
  ['Matelas 140 cm', 60],
  ['Matelas 160 à 200 cm', 80],
]
const travel = FAQS[2]
const power = FAQS[4]
const steamFaq = {
  q: 'La désinfection vapeur convient-elle à tous les textiles ?',
  a: 'Nous proposons la désinfection vapeur après vérification de la matière et des consignes du fabricant. Si le textile ou son support ne tolère pas la chaleur ou l’humidité, nous écartons la vapeur.',
}
function service(
  id,
  label,
  h1,
  desc,
  prices,
  steps,
  q,
  a,
  path = '/nettoyage-' + id,
) {
  const textile = !['auto', 'chantier'].includes(id)
  return {
    id,
    label,
    h1,
    desc,
    path,
    prices: prices || [[label, null]],
    steps,
    faq: [{ q, a }, ...(textile ? [steamFaq] : []), power, travel],
    textile,
  }
}
export const services = [
  service(
    'canape',
    'Canapé',
    'Nettoyage de canapé à domicile',
    'Tissu, microfibre ou velours, de la banquette deux places au canapé panoramique. Pour le cuir, vérification préalable indispensable.',
    sofa,
    [
      'Repérer les zones de contact sur les bras et les appuis de tête.',
      'Aspirer entre les coussins et tester la tenue de la couleur.',
      'Nettoyer par injection-extraction et proposer la désinfection vapeur sur les tissus compatibles.',
      'Laisser sécher 7 à 8 h, fenêtres ouvertes.',
    ],
    'Peut-on ajouter des assises ?',
    'Oui, précisez le nombre de fauteuils et de chaises en tissu pour les inclure dans le devis.',
  ),
  service(
    'matelas',
    'Matelas',
    'Nettoyage de matelas à domicile',
    'Indiquez la largeur du couchage, les faces concernées et la nature des marques, notamment les traces de transpiration ou d’urine.',
    bed,
    [
      'Retirer le linge de lit.',
      'Examiner le coutil, les coutures et les zones tachées.',
      'Aspirer puis extraire sur les surfaces compatibles en limitant l’humidité.',
      'Laisser sécher 10 h maximum à découvert, fenêtres ouvertes.',
    ],
    'Puis-je dormir dessus le soir même ?',
    'Oui si le nettoyage a lieu le matin : comptez 10 h de séchage au maximum, fenêtres ouvertes. Attendez qu’il soit sec avant de remettre le protège-matelas.',
  ),
  service(
    'tapis',
    'Tapis',
    'Nettoyage de tapis à domicile',
    'Un tapis de salon et un tapis de passage se distinguent par leur taille, leur densité et leur support. Le devis tient compte de ces trois éléments.',
    [['Tapis', 30, 'Dès ']],
    [
      'Mesurer hors franges.',
      'Contrôler le revers et les teintures.',
      'Dépoussiérer puis nettoyer selon la fibre.',
      'Laisser sécher 2 h maximum avant de replacer les meubles.',
    ],
    'Quel tarif pour un grand tapis ?',
    'Le prix démarre à 30 €. Envoyez longueur, largeur et étiquette pour un chiffrage personnalisé.',
  ),
  service(
    'tapis-fait-main',
    'Tapis fait main',
    'Nettoyage de tapis fait main',
    'Nœuds, franges, couleurs contrastées et réparations anciennes demandent un examen préalable pour décider si le nettoyage à domicile est possible.',
    null,
    [
      'Photographier le dos et les lisières.',
      'Identifier les zones fragiles.',
      'Évaluer le risque de dégorgement.',
      'Valider la méthode ou renoncer si la pièce est trop sensible.',
    ],
    'Acceptez-vous un tapis sans étiquette ?',
    'Envoyez un gros plan du tissage et des franges. Sans identification suffisante, nous ne pouvons pas confirmer la prise en charge.',
  ),
  service(
    'fauteuil-chaises',
    'Fauteuils et chaises',
    'Nettoyage de fauteuils et chaises en tissu',
    'Assise seule, dossier capitonné ou accoudoirs rembourrés, une photo de profil permet de préciser le travail sur chaque siège.',
    [
      ['Fauteuil', 40],
      ['Chaise en tissu', 10, 'Environ '],
    ],
    [
      'Compter les sièges par modèle.',
      'Contrôler les coutures et les passepoils.',
      'Aspirer et nettoyer séparément dossier et assise.',
      'Espacer les sièges pour les laisser sécher.',
    ],
    'Les chaises sont-elles facturées à l’unité ?',
    'Oui, comptez environ 10 € par chaise en tissu, à confirmer selon le modèle.',
  ),
  {
    ...service(
      'auto',
      'Voiture',
      'Nettoyage intérieur de voiture à domicile',
      'Choisissez l’Essentielle pour l’entretien courant ou la Premium pour inclure le shampouinage des sièges et tapis.',
      SERVICES.slice(0, 2).map((s) => [s.title + ' · ' + s.duration, s.from]),
      [
        'Vider les effets personnels.',
        'Aspirer habitacle et coffre.',
        'Nettoyer plastiques, vitres et rétroviseurs.',
        'En Premium, shampouiner les sièges et prévoir 2 à 4 h de séchage.',
      ],
      null,
      null,
      '/auto',
    ),
    faq: AUTO_FAQS,
  },
  service(
    'pro',
    'Textile professionnel',
    'Nettoyage textile pour professionnels',
    'Matelas d’hôtel, sièges de bureau et banquettes d’accueil à Paris et dans les Hauts-de-Seine. Organisons le passage selon les horaires de votre établissement.',
    null,
    [
      'Recenser les matelas par largeur et les assises par matière.',
      'Découper le site en zones selon leur fréquentation.',
      'Nettoyer les lots prévus au devis, avec désinfection vapeur si la matière le permet.',
      'Planifier la remise en service selon le séchage.',
    ],
    'Comment préparer un devis pour plusieurs salles ?',
    'Joignez un inventaire par salle, une photo de chaque modèle et les contraintes d’accès. Indiquez les espaces à rouvrir en priorité.',
    '/professionnels',
  ),
  {
    ...service(
      'chantier',
      'Fin de chantier',
      'Nettoyage de fin de chantier à Courbevoie',
      CHANTIER.description,
      null,
      CHANTIER.checklist,
      null,
      null,
      CHANTIER.path,
    ),
    faq: CHANTIER.faqs,
    extra: CHANTIER.priceNote + ' ' + CHANTIER.zone,
  },
]
export const byId = Object.fromEntries(services.map((s) => [s.id, s]))
const towns = [
  [
    'Courbevoie',
    'Déplacement offert dans notre ville de départ. Pour un canapé convertible, précisez si la demande concerne aussi le matelas intérieur.',
    'Quand replier le convertible ?',
    'Gardez le mécanisme ouvert tant que le textile reste humide. Si le matelas est traité, comptez 10 h de séchage au maximum.',
  ],
  [
    'Nanterre',
    'Pour un salon modulable à Nanterre, une vue de face ne montre pas toujours la profondeur des éléments. Ajoutez un croquis de leur disposition.',
    'Le pouf fait-il partie de l’angle ?',
    'Photographiez-le séparément si vous pouvez le déplacer. Nous préciserons au devis les éléments compris dans le tarif d’angle.',
  ],
  [
    'Boulogne-Billancourt',
    'Vous préparez un déménagement à Boulogne-Billancourt ? Choisissez entre un nettoyage dans le logement de départ et une intervention après installation.',
    'Peut-on emballer le canapé le lendemain ?',
    'Comptez au moins 8 h de séchage et contrôlez les coutures. Si elles sont encore humides, décalez l’emballage pour éviter d’enfermer l’humidité.',
  ],
  [
    'Rueil-Malmaison',
    'Pour réunir canapé et tapis à Rueil-Malmaison, indiquez la largeur du tapis et la forme du canapé. Un devis commun permet de calculer la remise.',
    'Combien pour un trois places et un fauteuil ?',
    'Avec un canapé à 80 € et un fauteuil à 40 €, la réduction est de 8 €. Le total indicatif est de 112 € hors déplacement.',
  ],
  [
    'Levallois-Perret',
    'Pour un canapé clair à Levallois-Perret, envoyez une photo en lumière naturelle du coussin entier. Le cadrage permet de distinguer la limite de la tache et les différences de teinte.',
    'Faut-il traiter seulement la marque ?',
    'Une reprise très localisée peut laisser un contour. On examine le panneau jusqu’aux coutures pour proposer une intervention cohérente.',
  ],
  [
    'Neuilly-sur-Seine',
    'Votre salon à Neuilly-sur-Seine mêle cuir et tissu ? Détaillez la matière de chaque partie, y compris les côtés et les coussins amovibles.',
    'Comment vérifier le revêtement ?',
    'Cherchez la référence du fabricant sous le canapé ou sur la facture. Le cuir ne sera envisagé qu’après vérification, avec une méthode adaptée.',
  ],
  [
    'Issy-les-Moulineaux',
    'Pour organiser le passage à Issy-les-Moulineaux pendant une journée de télétravail, signalez vos appels et la proximité entre le bureau et le salon.',
    'La machine est-elle bruyante ?',
    'L’aspiration s’entend. Prévoyez un créneau sans réunion et gardez un accès libre entre la prise électrique et le canapé.',
  ],
  [
    'Paris 15e',
    'Pour une intervention dans le 15e arrondissement de Paris, indiquez l’étage, la présence d’un ascenseur et les modalités d’accès au bâtiment, sans communiquer de code dans la demande.',
    'Comment préparer un petit séjour ?',
    'Dégagez le passage de la porte au canapé et écartez la table basse si possible. Une photo du recul disponible nous aide à prévoir la place pour le matériel.',
  ],
]
export const zones = [
  ...new Set([
    ...CITIES,
    ...towns.map((t) => t[0]),
    'La Défense',
    'Suresnes',
    'Bois-Colombes',
  ]),
]
export const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
export const cities = towns.map(([city, desc, q, a]) => ({
  ...byId.canape,
  city,
  path: '/nettoyage-canape-domicile-' + slug(city),
  h1: 'Nettoyage de canapé à domicile à ' + city,
  desc,
  local: localAdvice[city],
  faq: [{ q, a }, ...localAdvice[city].questions.map(([q, a]) => ({ q, a }))],
}))
export const articles = guides.map(([id, h1, desc, heading, body, tip]) => ({
  path: '/actualites/' + slug(h1),
  h1,
  desc,
  heading,
  body,
  tip,
  related: byId[id],
  ...articleText(slug(h1)),
}))
export const pages = [
  [
    '/',
    'Nettoyage de canapé, matelas et tapis à domicile à Paris et dans les Hauts-de-Seine',
    'Klin Studio à Courbevoie · Canapé dès 60 €, matelas dès 40 €, tapis dès 30 €. Devis sur photo et déplacement offert jusqu’à 15 km.',
  ],
  [
    '/prestations',
    'Tarifs et prestations à domicile',
    'Comparez les tarifs par format, profitez de la remise sur le deuxième textile et consultez les frais de déplacement depuis Courbevoie.',
  ],
  [
    '/textile',
    'Nettoyage textile à domicile',
    'Choisissez votre prestation selon la matière, la forme des assises et les dimensions de vos tapis et matelas.',
  ],
  [
    '/realisations',
    'Nos réalisations textiles',
    'Découvrez en photos et en vidéo les canapés nettoyés et comparez la même chaise avant et après intervention.',
  ],
  [
    '/a-propos',
    'Klin Studio à Courbevoie',
    'Découvrez notre façon de travailler à domicile, du premier échange sur photo au contrôle du résultat.',
  ],
  [
    '/contact',
    'Contact et rendez-vous',
    'Appelez Klin Studio au 07 56 85 27 58 ou préparez une demande de devis sur WhatsApp avec vos disponibilités.',
  ],
  [
    '/actualites',
    'Nos conseils',
    'Guides pratiques pour entretenir vos textiles, réagir aux taches et préparer un nettoyage à domicile.',
  ],
  [
    '/mentions-legales',
    'Mentions légales',
    'Coordonnées de contact de Klin Studio et hébergement du site.',
  ],
  [
    '/confidentialite',
    'Confidentialité',
    'Fonctionnement du formulaire de devis, des liens WhatsApp et des polices du site.',
  ],
].map(([path, h1, desc]) => ({
  path,
  h1,
  desc,
  faq:
    path === '/'
      ? [
          steamFaq,
          FAQS[5],
          power,
          travel,
          {
            q: 'Quand régler la prestation ?',
            a: 'Vous réglez sur place après vérification du travail.',
          },
        ]
      : undefined,
}))
export const routes = [
  ...pages,
  ...services,
  ...cities,
  ...['auto', 'matelas'].map((id) => ({
    ...byId[id],
    city: 'Courbevoie',
    h1: byId[id].h1 + ' à Courbevoie',
    path: '/nettoyage-' + id + '-domicile-courbevoie',
    desc:
      id === 'auto'
        ? 'À Courbevoie, indiquez le type de véhicule et la distance entre votre place de stationnement et la prise électrique. Supplément de 15 € pour SUV, 4×4 et 7 places.'
        : 'À Courbevoie, organisez le passage en fonction du couchage disponible. Comptez environ 45 minutes d’intervention pour un matelas et 10 h de séchage au maximum.',
  })),
  ...articles,
]
export const missing = {
  path: '/404',
  h1: 'Page introuvable',
  desc: 'Cette adresse ne correspond à aucune page de Klin Studio.',
}
