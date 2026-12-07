// OREM (Sanity l4o0lkxd): fill the empty SEO / identity fields and publish them.
// Run from this folder with your own Sanity login (no token in files):
//   SANITY_ACTIVE_ENV=orem npx sanity exec scripts/orem-seo-fill.mjs --with-user-token
// Only fills fields that are empty (setIfMissing). Refuses to run on any other project
// and stops if a draft of the documents exists, so nothing is left unpublished.
import {getCliClient} from 'sanity/cli'

const OREM = 'l4o0lkxd'
const SITE_CONFIG = '9f1cdc15-9266-4278-9142-7915bf947509'
const CATHEDRAL = '6b71b0c5-9d72-4a2e-9404-d4a3bbe91037'

const client = getCliClient({apiVersion: '2025-08-24'})
const {projectId, dataset} = client.config()
if (projectId !== OREM || dataset !== 'production') {
  console.error(`Stopped: this is ${projectId}/${dataset}, not OREM ${OREM}/production.`)
  process.exit(1)
}

const drafts = await client.fetch(`*[_id in $ids]._id`, {ids: [`drafts.${SITE_CONFIG}`, `drafts.${CATHEDRAL}`]})
if (drafts.length) {
  console.error(`Stopped: unpublished drafts exist (${drafts.join(', ')}). Publish or discard them in the Studio first.`)
  process.exit(1)
}

const siteConfig = {
  legalName: 'Mokum GmbH',
  founderName: 'Remo Caminada',
  sameAs: ['https://www.instagram.com/orem.swiss/'],
  contactEmail: 'we@orem.xyz',
  postalAddress: {
    streetAddress: 'Via Puoz sut 4',
    postalCode: '7152',
    addressLocality: 'Sagogn',
    addressRegion: 'GR',
    addressCountry: 'CH',
  },
  studioSummary:
    'OREM® is a Swiss fashion label from Sagogn, Graubünden, founded by Remo Caminada and operated by Mokum GmbH. ' +
    'Its first piece, The Cathedral (Fall/Winter 2026), is a coat of rare Spanish shearling, made by hand by a master tailor ' +
    'from one of Italy’s most storied sartorie. Its geometric cut follows the universal laws of music: the octave, the fifth ' +
    'and the fourth. OREM makes pieces that are built to endure.',
  disciplines: ['Fashion design', 'Outerwear', 'Shearling coats', 'Italian tailoring'],
  defaultSeo: {
    _type: 'seoObject',
    metaTitle: 'OREM® | Swiss fashion label by Remo Caminada',
    metaDescription:
      'OREM is a Swiss fashion label by Remo Caminada. The Cathedral: a hand-tailored Spanish shearling coat, cut by the laws of music. Fall/Winter 2026.',
  },
}

const cathedral = {
  year: '2026',
  industry: 'Fashion',
  services: ['Fashion design', 'Outerwear', 'Shearling coat', 'Italian tailoring'],
  seoSummary:
    'The Cathedral is the first piece by OREM, for Fall/Winter 2026. A coat of rare Spanish shearling whose geometric cut ' +
    'is composed according to the universal laws of music: the octave, the fifth and the fourth. A master tailor from one of ' +
    'Italy’s most storied sartorie gives it form and stature by hand. Built like a cathedral: to endure.',
  seo: {
    _type: 'seoObject',
    metaTitle: 'The Cathedral, Spanish shearling coat | OREM',
    metaDescription:
      'The Cathedral by OREM, Fall/Winter 2026: a Spanish shearling coat, hand-tailored in Italy, its cut composed by the octave, the fifth and the fourth.',
  },
}

const before = await client.fetch(`*[_id in $ids]{_id, legalName, founderName, studioSummary, year, seoSummary, seo, defaultSeo}`, {ids: [SITE_CONFIG, CATHEDRAL]})
console.log('Before:', JSON.stringify(before, null, 1))

const res = await client
  .transaction()
  .patch(SITE_CONFIG, (p) => p.setIfMissing(siteConfig))
  .patch(CATHEDRAL, (p) => p.setIfMissing(cathedral))
  .commit()
console.log('Published. Transaction', res.transactionId)

const after = await client.fetch(`*[_id in $ids]{_id, legalName, founderName, sameAs, contactEmail, postalAddress, studioSummary, disciplines, defaultSeo, year, industry, services, seoSummary, seo}`, {ids: [SITE_CONFIG, CATHEDRAL]})
console.log('After:', JSON.stringify(after, null, 1))
