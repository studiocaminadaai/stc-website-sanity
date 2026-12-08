// OREM (Sanity l4o0lkxd): mark The Cathedral as an object for sale (Remo, 2026-12-08).
// Run from this folder with your own Sanity login (no token in files):
//   SANITY_ACTIVE_ENV=orem npx sanity exec scripts/orem-product.mjs --with-user-token
// Sets project.product and publishes. Price and availability stay empty (price on request)
// until Remo gives them. Refuses any other project; stops on drafts.
import {getCliClient} from 'sanity/cli'

const OREM = 'l4o0lkxd'
const CATHEDRAL = '6b71b0c5-9d72-4a2e-9404-d4a3bbe91037'

const client = getCliClient({apiVersion: '2025-08-24'})
const {projectId, dataset} = client.config()
if (projectId !== OREM || dataset !== 'production') {
  console.error(`Stopped: this is ${projectId}/${dataset}, not OREM ${OREM}/production.`)
  process.exit(1)
}
const drafts = await client.fetch(`*[_id == $id]._id`, {id: `drafts.${CATHEDRAL}`})
if (drafts.length) {
  console.error(`Stopped: an unpublished draft of The Cathedral exists. Publish or discard it in the Studio first.`)
  process.exit(1)
}

const res = await client
  .patch(CATHEDRAL)
  .set({
    product: {
      forSale: true,
      material: 'Spanish shearling',
      madeIn: 'Italy',
      inquiryUrl: 'mailto:we@orem.xyz',
    },
  })
  .commit()
console.log('Published.', res._id)
console.log(JSON.stringify(await client.fetch(`*[_id == $id][0]{name, product}`, {id: CATHEDRAL}), null, 1))
