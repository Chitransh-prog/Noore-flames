import { groq } from 'next-sanity'

const productFields = groq`
  _id, title, "slug": slug.current, kind, tagline, price, compareAtPrice,
  sizeMl, stock, notes, candleQuote, accentColor, forWomen, featured,
  images, "model3dUrl": model3d.asset->url
`

export const ALL_PRODUCTS_QUERY = groq`
  *[_type == "product"] | order(featured desc, _createdAt asc) { ${productFields} }
`

export const FEATURED_PRODUCTS_QUERY = groq`
  *[_type == "product" && featured == true] | order(_createdAt asc)[0...4] { ${productFields} }
`

export const PRODUCT_BY_SLUG_QUERY = groq`
  *[_type == "product" && slug.current == $slug][0] {
    ${productFields},
    description,
    "related": *[_type == "product" && kind == ^.kind && _id != ^._id][0...3] { ${productFields} }
  }
`

export const PRODUCT_SLUGS_QUERY = groq`*[_type == "product" && defined(slug.current)].slug.current`

export const COLLECTION_BY_SLUG_QUERY = groq`
  *[_type == "collection" && slug.current == $slug][0] {
    title, intro, cover,
    "products": products[]-> { ${productFields} }
  }
`

export const COLLECTION_SLUGS_QUERY = groq`*[_type == "collection" && defined(slug.current)].slug.current`

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]`

export const HERO_SLIDES_QUERY = groq`
  *[_type == "heroSlide"] | order(order asc) {
    _id, image, focal, "videoUrl": video.asset->url
  }
`
