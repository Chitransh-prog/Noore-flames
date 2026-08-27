import { type SchemaTypeDefinition } from 'sanity'
import { product } from './product'
import { collection } from './collection'
import { journalPost } from './journalPost'
import { order } from './order'
import { homePage } from './homePage'
import { siteSettings } from './siteSettings'
import { heroSlide } from './heroSlide'

export const schemaTypes: SchemaTypeDefinition[] = [
  product,
  collection,
  journalPost,
  order,
  homePage,
  siteSettings,
  heroSlide,
]

