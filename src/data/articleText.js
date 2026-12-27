// Each file follows its public slug. A heading starts a section, a question starts a FAQ pair.
const texts = import.meta.glob('./articles/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
})
export function articleText(slug) {
  const text = texts['./articles/' + slug + '.txt']
  if (!text) throw new Error('Article absent : ' + slug)
  const sections = [],
    faq = []
  for (const line of text
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)) {
    if (line.startsWith('# '))
      sections.push({ title: line.slice(2), paragraphs: [] })
    else if (line.startsWith('? ')) faq.push({ q: line.slice(2) })
    else if (faq.length) {
      if (faq.at(-1).a) throw new Error('Réponse FAQ en double : ' + slug)
      faq.at(-1).a = line
    } else sections.at(-1).paragraphs.push(line)
  }
  if (
    faq.length < 2 ||
    faq.length > 3 ||
    faq.some((item) => !item.a) ||
    sections.some((s) => !s.paragraphs.length)
  )
    throw new Error('Article incomplet : ' + slug)
  return { sections, faq }
}
