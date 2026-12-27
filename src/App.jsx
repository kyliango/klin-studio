import { useLocation } from 'react-router-dom'
import {
  routes,
  missing,
  services,
  articles,
  promo,
  cities,
  byId,
} from './data/catalog'
import { SITE } from './data/site'
import { TRAVEL, SERVICES } from './data/services'
import { reviews } from './data/reviews'
import { Header, Footer, Actions } from './components/Layout'
import Quote from './components/Quote'
import { Photo, Gallery, Compare, Videos } from './components/Gallery'
import useReveal from './hooks/useReveal'

function Steps({ title, steps }) {
  return (
    <section>
      <h2>{title}</h2>
      <ol className="tiles">
        {steps.map((text, i) => (
          <li className="panel" key={text}>
            <small>0{i + 1}</small>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
function Faq({ faq }) {
  return (
    <section>
      <h2>Questions fréquentes</h2>
      {faq.map(({ q, a }) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  )
}
function Cards({ list }) {
  return (
    <div className="tiles">
      {list.map((s) => (
        <a key={s.path} className="panel" href={s.path}>
          <small>{s.related?.label || s.label} ↗</small>
          <h3>{s.h1}</h3>
          <p>{s.desc}</p>
        </a>
      ))}
    </div>
  )
}
function Others({ page }) {
  return (
    <section>
      <h2>{page.id ? 'Autres prestations' : 'Nos services'}</h2>
      <Cards
        list={services.filter(
          (s) => s.id !== page.id && (page.path != '/textile' || s.textile),
        )}
      />
    </section>
  )
}
function Prices({ list }) {
  return (
    <>
      {list.map((s) => (
        <div key={s.id}>
          {s.prices.map(([label, amount, prefix]) => (
            <div className="rate" key={label}>
              <span>{label}</span>
              <b>
                {amount ? (
                  <>
                    {prefix}
                    {amount} €
                  </>
                ) : (
                  'Sur devis'
                )}
              </b>
            </div>
          ))}
          {s.id === 'auto' && <p>+15 € pour 4×4, SUV ou 7 places</p>}
        </div>
      ))}
    </>
  )
}
function Travel() {
  return (
    <section>
      <h2>Déplacement depuis Courbevoie</h2>
      {TRAVEL.map((t) => (
        <div key={t.range} className="rate">
          <span>{t.range}</span>
          <b>{t.price}</b>
        </div>
      ))}
    </section>
  )
}
function About() {
  return (
    <section className="split">
      <Photo i={4} />
      <div>
        <small>À propos de Klin Studio</small>
        <h2>De Courbevoie à votre salon</h2>
        <p>
          Notre spécialité, ce sont les textiles qui restent chez vous. Un
          canapé qui ne passe plus la porte, un matelas trop grand pour la
          voiture ou une rangée de chaises à préparer pour un dîner.
        </p>
        <p>
          Sur photo, nous précisons le format et les points à examiner. Sur
          place, nous vérifions la matière avec vous et discutons des traces qui
          risquent de rester.
        </p>
        <a href="/contact">Parler de votre projet →</a>
      </div>
    </section>
  )
}
function Intro({ page }) {
  return (
    <section>
      <small>Klin Studio · Courbevoie</small>
      <h1>{page.h1}</h1>
      <p>{page.desc}</p>
    </section>
  )
}
function Home({ page }) {
  return (
    <>
      <section className="split hero">
        <div>
          <a href={SITE.googleMaps} className="eyebrow">
            ★★★★★ · 5/5 · 25 avis Google
          </a>
          <h1>
            Nettoyage de <em>canapé, matelas et tapis</em> à domicile à Paris et
            dans les Hauts-de-Seine
          </h1>
          <p>Canapé dès 60 € · Matelas dès 40 € · Tapis dès 30 €</p>
          <ul>
            <li>Désinfection vapeur sur les textiles compatibles</li>
            <li>Produits écologiques et non dangereux</li>
            <li>Déplacement offert jusqu’à 15 km de Courbevoie</li>
            <li>Matériel fourni et paiement après intervention</li>
          </ul>
          <Actions />
          <strong>{promo}</strong>
        </div>
        <Compare auto />
      </section>
      <section>
        <small>Tarifs à domicile</small>
        <h2>Quelle forme a votre canapé ?</h2>
        <div className="tiles photos">
          {[6, 5, 1].map((n, i) => (
            <a key={i} href="/nettoyage-canape">
              <Photo i={n} />
              <h3>
                {['Canapé', 'Angle', 'Panoramique'][i]} ·{' '}
                {['dès 60', '110', '140'][i]} €
              </h3>
            </a>
          ))}
        </div>
        <p>{promo}</p>
        <a href="/prestations">Voir tous les prix →</a>
      </section>
      <section>
        <a href={SITE.googleMaps}>★★★★★ 5/5 sur 25 avis Google ↗</a>
        <h2>Les mots de nos clients</h2>
        <div className="tiles">
          {reviews.filter((r) => !r.auto).slice(0, 6).map((r) => (
            <blockquote key={r.name} className="panel">
              « {r.text} »<p>{r.name}</p>
            </blockquote>
          ))}
        </div>
      </section>
      <Gallery />
      <section>
        <small>Produits et méthode</small>
        <h2>Comment fonctionne l’injection-extraction ?</h2>
        <p>
          Sur les fibres compatibles, la machine dépose une solution nettoyante
          puis aspire le liquide chargé de saletés. Nous choisissons le produit
          selon la matière et la tache. Le contrôle de la couleur guide la
          décision de poursuivre ou de s’arrêter.
        </p>
      </section>
      <Steps title="Un nettoyage en quatre étapes" steps={byId.canape.steps} />
      <Videos />
      <Quote page={page} />
      <Others page={page} />
      <Steps
        title="Comment réserver ?"
        steps={[
          'Devis · Envoyez vos photos et votre ville.',
          'Rendez-vous · Validez le tarif et choisissez un créneau avec nous.',
          'Profitez · Une fois le tissu sec, retrouvez votre salon.',
        ]}
      />
      <About />
      <Steps
        title="6 raisons de choisir Klin Studio"
        steps={[
          'Le canapé reste chez vous.',
          'Vous connaissez le tarif avant le passage.',
          'Klin Studio dispose d’une assurance responsabilité civile professionnelle (RC pro).',
          'Deux articles textiles donnent droit à la remise.',
          'Vous pouvez nous joindre 7j/7 de 7h à 22h.',
          'Vous payez après vérification.',
        ]}
      />
      <section>
        <h2>Pourquoi faire appel à un professionnel ?</h2>
        <p>
          Une trace en bord de coussin peut venir d’un détachage trop humide.
          Rajouter du produit risque de l’élargir. Un professionnel peut
          examiner le panneau entier, les coutures et le garnissage pour choisir
          la quantité de solution et les passages d’aspiration.
        </p>
      </section>
      <Faq faq={page.faq} />
      <section>
        <a href="/actualites">Tous nos conseils →</a>
        <h2>Derniers articles</h2>
        <Cards list={articles.slice(0, 3)} />
      </section>
    </>
  )
}
function TextileMethod() {
  return (
    <p>
      Nous utilisons des produits écologiques et non dangereux. La désinfection
      vapeur est disponible après vérification de la compatibilité du textile.
    </p>
  )
}
function City({ page }) {
  const local = page.local
  const guide = articles.find((a) =>
    a.path.startsWith('/actualites/' + local.guide),
  )
  const blocks = {
    reading: (
      <section key="reading">
        <h2>Pour préparer la visite</h2>
        <Cards list={[guide]} />
      </section>
    ),
    advice: (
      <section key="advice" className="split">
        {local.video === 0 ? (
          <video
            controls
            playsInline
            preload="none"
            width="720"
            height="1280"
            poster="/medias/chantiers/video-canape-angle-beige-chine-poster.jpg"
            src="/medias/chantiers/video-canape-angle-beige-chine.mp4"
            aria-label="Canapé d’angle beige chiné"
          />
        ) : (
          <Photo i={local.media} />
        )}
        <div>
          <h2>{local.title}</h2>
          {local.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {!local.order.includes('reading') && (
            <a href={guide.path}>{guide.h1} →</a>
          )}
        </div>
      </section>
    ),
    price: (
      <section key="price">
        <h2>Tarifs canapé à {page.city}</h2>
        <Prices list={[page]} />
        <strong>{promo}</strong>
        <a href={local.link}>{local.label} →</a>
      </section>
    ),
    questions: <Faq key="questions" faq={page.faq} />,
  }
  return (
    <>
      <section>
        <small>Klin Studio · {page.city}</small>
        <h1>{page.h1}</h1>
        <p>{page.desc}</p>
        <a className="btn btn-primary" href="/contact#devis">
          Demander un devis →
        </a>
      </section>
      {local.order.map((key) => blocks[key])}
    </>
  )
}
function Service({ page }) {
  const { id, faq, steps, textile } = page
  return (
    <>
      <section>
        <small>À domicile · {page.city || 'Paris et Hauts-de-Seine'}</small>
        <h1>{page.h1}</h1>
        <p>{page.desc}</p>
        <Prices list={[page]} />
        {textile && (
          <>
            <TextileMethod />
            <strong>{promo}</strong>
          </>
        )}
        <Actions />
        {page.extra && <p>{page.extra}</p>}
        {id === 'canape' && (
          <>
            <p>
              Environ 45 min selon le format. Tissu, microfibre et velours après
              contrôle. Cuir uniquement après vérification préalable.{' '}
              <a href="/nettoyage-fauteuil-chaises">
                Voir les fauteuils et chaises →
              </a>
            </p>
            <div className="flex flex-wrap gap-4">
              {cities
                .filter((c) => c !== page)
                .map((c) => (
                  <a key={c.path} href={c.path}>
                    {c.city}
                  </a>
                ))}
            </div>
          </>
        )}
        {id === 'matelas' && <p>Durée indicative de l’intervention · 45 min</p>}
      </section>
      {id === 'auto' && (
        <section className="split">
          <video
            controls
            playsInline
            preload="none"
            width="540"
            height="960"
            poster="/medias/opt/auto-2.jpg"
            src="/medias/opt/auto-2.mp4"
            aria-label="Nettoyage intérieur de voiture"
          />
          <div>
            {SERVICES.slice(0, 2).map((s) => (
              <div key={s.id}>
                <h2>{s.title}</h2>
                <p>{s.features.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {id === 'canape' && (
        <section className="split">
          <Photo i={0} />
          <div>
            <h2>Quels éléments inclure dans le devis ?</h2>
            <p>
              Montrez le canapé entier, y compris les retours, puis les zones de
              contact sur les dossiers et les bras. Précisez quels coussins se
              retirent et si les deux faces sont à traiter.
            </p>
            <a href="/realisations">Voir les résultats sur tissu →</a>
          </div>
        </section>
      )}
      <Steps
        title={
          id === 'chantier'
            ? 'Les surfaces à remettre en état'
            : 'Le déroulement sur place'
        }
        steps={steps}
      />
      <Faq faq={faq} />
      <Travel />
      <Quote page={page} />
      {articles.some((a) => a.related.id === id) && (
        <section>
          <h2>Conseils pratiques</h2>
          <Cards
            list={articles.filter((a) => a.related.id === id).slice(0, 3)}
          />
        </section>
      )}
      <Others page={page} />
    </>
  )
}
function hasQuote(page) {
  return (
    !page.related &&
    !page.local &&
    !['/actualites', '/mentions-legales', '/confidentialite', '/404'].includes(
      page.path,
    )
  )
}
function Content({ page }) {
  if (page.path === '/') return <Home page={page} />
  if (page.local) return <City page={page} />
  if (page.id) return <Service page={page} />
  if (page.related)
    return (
      <div className="mx-auto max-w-3xl py-10">
        <a href="/actualites">← Nos conseils</a>
        <article>
          <h1>{page.h1}</h1>
          <p>{page.desc}</p>
          <h2>{page.heading}</h2>
          <p>{page.body}</p>
          <p>{page.tip}</p>
          {page.sections?.map(({ title, paragraphs }) => (
            <div key={title}>
              <h2>{title}</h2>
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          ))}
          {page.faq && <Faq faq={page.faq} />}
        </article>
        <a className="btn btn-primary my-8" href={page.related.path}>
          {page.related.h1} →
        </a>
        <Cards
          list={articles
            .filter((a) => a !== page && a.related === page.related)
            .slice(0, 2)}
        />
      </div>
    )
  const body = {
    '/actualites': (
      <section>
        <Cards list={articles} />
      </section>
    ),
    '/a-propos': <About />,
    '/realisations': <Gallery full />,
    '/contact': (
      <section>
        <h2>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
        </h2>
        <p>7j/7 · 7h – 22h · Courbevoie (92400)</p>
      </section>
    ),
    '/prestations': (
      <>
        <section>
          <strong>{promo}</strong>
          <Prices list={services} />
          <Actions />
        </section>
        <Travel />
      </>
    ),
    '/textile': (
      <>
        <TextileMethod />
        <Others page={page} />
      </>
    ),
    '/mentions-legales': (
      <section>
        <h2>Éditeur du site</h2>
        <p>Kylian GIARD OUADIFI · Klin Studio</p>
        <p>87 rue de Strasbourg, 92400 Courbevoie</p>
        <p>SIRET 100 646 421 00014</p>
        <p>
          Contact téléphonique · <a href={SITE.phoneHref}>{SITE.phone}</a>
        </p>
        <h2>Hébergement</h2>
        <p>Vercel Inc.</p>
      </section>
    ),
    '/confidentialite': (
      <section>
        <p>
          Le formulaire prépare un lien WhatsApp dans votre navigateur. Lorsque
          vous continuez, le texte est transmis à WhatsApp dans l’adresse du
          lien et peut figurer dans votre historique. Klin Studio reçoit votre
          demande si vous envoyez le message, afin de préparer le devis et le
          rendez-vous.
        </p>
        <p>
          Évitez les informations sensibles et recadrez les photos. Vous pouvez
          aussi appeler le {SITE.phone}. Le chargement des pages et des polices
          établit des connexions avec Vercel et Google Fonts.
        </p>
        <p>
          Responsable du traitement · Kylian GIARD OUADIFI (Klin Studio). Pour
          toute question sur vos informations, appelez le {SITE.phone}.
        </p>
      </section>
    ),
    '/404': <a href="/">Retour à l’accueil →</a>,
  }
  return (
    <>
      <Intro page={page} />
      {body[page.path]}
      {hasQuote(page) && <Quote page={page} />}
    </>
  )
}
export function lookup(path) {
  return (
    routes.find((p) => p.path === (path.replace(/\/$/, '') || '/')) || missing
  )
}
export default function App() {
  const page = lookup(useLocation().pathname)
  useReveal(page.path)
  return (
    <>
      <Header />
      <main>
        <Content page={page} />
      </main>
      <Footer hasQuote={hasQuote(page)} />
    </>
  )
}
