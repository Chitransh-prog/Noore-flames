import { createClient } from '@sanity/client'
import { readFileSync } from 'node:fs'

const env = Object.fromEntries(
  readFileSync('.env.local', 'utf8').split('\n')
    .filter((l) => l.trim() && !l.startsWith('#') && l.includes('='))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')] })
)

console.log('projectId:', env.NEXT_PUBLIC_SANITY_PROJECT_ID)
console.log('dataset  :', env.NEXT_PUBLIC_SANITY_DATASET)

const c = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01',
  useCdn: false,
})

const counts = await c.fetch(`{
  "products":   count(*[_type == "product"]),
  "featured":   count(*[_type == "product" && featured == true]),
  "withImages": count(*[_type == "product" && count(images) > 0]),
  "collections":count(*[_type == "collection"]),
  "heroSlides": count(*[_type == "heroSlide"]),
  "settings":   count(*[_type == "siteSettings"]),
  "drafts":     count(*[_id in path("drafts.**")])
}`)
console.log(counts)

const sample = await c.fetch(`*[_type == "product"][0...3]{title, featured, "imgs": count(images)}`)
console.log(sample)
