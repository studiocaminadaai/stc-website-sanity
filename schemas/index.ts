// stc-website-sanity/schemas/index.ts
import project from './project'
import section from './section'
import mediaItem from './mediaItem'
import twoColumnMedia from './twoColumnMedia'
import threeColumnMedia from './threeColumnMedia'
import fourColumnMedia from './fourColumnMedia'
import modularMediaItem from './modularMediaItem'
import siteConfig from './siteConfig'
import fontResource from './fontResource'
import effectResource from './effectResource'
import customSpacing from './customSpacing' 
import awardOverlay from './awardOverlay'
import seoObject from './seoObject'
import {awardItem, pressItem} from './seoCredits'
import {concert, recording, lead} from './musician'

export const schemaTypes = [
  // Documents
  project,
  section,
  siteConfig,
  fontResource,
  effectResource,
  // Musician sites only (hidden in other Studios, see structure.ts)
  concert,
  recording,
  lead,
  
  // Objects
  seoObject,
  awardItem,
  pressItem,
  mediaItem,
  twoColumnMedia,
  threeColumnMedia,
  fourColumnMedia,
  modularMediaItem,
  customSpacing, 
  awardOverlay,
]