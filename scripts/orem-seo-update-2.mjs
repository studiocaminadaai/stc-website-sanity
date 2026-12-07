// OREM (Sanity l4o0lkxd): rewrite the SEO texts after Remo's review (2026-12-07):
// "not a fashion label, just OREM by Remo Caminada"; texts follow the Company Info text.
// Run from this folder with your own Sanity login (no token in files):
//   SANITY_ACTIVE_ENV=orem npx sanity exec scripts/orem-seo-update-2.mjs --with-user-token
// Overwrites only the fields listed below and publishes. Refuses any other project; stops on drafts.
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
  studioSummary:
    'OREM® is the personal expression of Swiss designer Remo Caminada, its founder. OREM is a trademark of Mokum GmbH, ' +
    'Sagogn, Switzerland. It brings together over two decades of exploration across design, architecture, objects, ' +
    'olfaction and classical music. Each idea determines the medium through which it wants to exist: clothing, object, ' +
    'fragrance, composition, image or whatever discipline it requires. OREM does not follow trends or seasons. ' +
    'Object N°1, The Cathedral (2026), is a coat hand-shaped in Italy from Spanish shearling, its proportions informed ' +
    'by sacred geometry and universal musical intervals. One seed. One object. One year.',
  disciplines: ['Design', 'Objects', 'Clothing', 'Fragrance', 'Architecture', 'Classical music'],
  'defaultSeo.metaTitle': 'OREM® by Remo Caminada',
  'defaultSeo.metaDescription':
    'OREM is the personal expression of Swiss designer Remo Caminada: objects, clothing, fragrance, music. Object N°1: The Cathedral.',
}

const cathedral = {
  industry: 'Design',
  services: ['Object', 'Clothing', 'Shearling coat', 'Hand-shaped in Italy'],
  seoSummary:
    'The Cathedral is Object N°1 by OREM (2026). An encounter between fashion, architecture and music: a coat mastered and ' +
    'hand-shaped in Italy from Spanish shearling, its proportions informed by sacred geometry and universal musical ' +
    'intervals. Its construction translates harmonic principles into volume, proportion and movement. One seed. One object. One year.',
  'seo.metaTitle': 'The Cathedral, Object N°1 | OREM',
  'seo.metaDescription':
    'The Cathedral, Object N°1 by OREM (2026): a coat hand-shaped in Italy from Spanish shearling, its proportions drawn from sacred geometry and music.',
}

const res = await client
  .transaction()
  .patch(SITE_CONFIG, (p) => p.set(siteConfig))
  .patch(CATHEDRAL, (p) => p.set(cathedral))
  .commit()
console.log('Published. Transaction', res.transactionId)

const after = await client.fetch(`*[_id in $ids]{_id, studioSummary, disciplines, defaultSeo{metaTitle, metaDescription}, industry, services, seoSummary, seo{metaTitle, metaDescription}}`, {ids: [SITE_CONFIG, CATHEDRAL]})
console.log('After:', JSON.stringify(after, null, 1))
