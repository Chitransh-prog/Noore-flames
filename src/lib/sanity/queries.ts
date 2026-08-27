import { groq } from 'next-sanity'

const productFields = groq`
  _id, title, "slug": slug.current, kind, tagline, sku, badge,
  variants[]{ _key, label, price, compareAtPrice, stock, sku },
  notes, ingredients, howToUse, longevity, burnTime, candleShape, candleQuote,
  accentColor, forWomen, featured,
  images[]{ ..., alt },
  "model3dUrl": model3d.asset->url
`

export const ALL_PRODUCTS_QUERY = groq`
  *[_type == "product"] | order(featured desc, _createdAt asc) { ${productFields} }
`

export const FEATURED_PRODUCTS_QUERY = groq`
  *[_type == "product" && featured == true] | order(_createdAt asc)[0...4] { ${productFields} }
`

export const PRODUCTS_BY_KIND_QUERY = groq`
  *[_type == "product" && kind == $kind] | order(_createdAt asc) { ${productFields} }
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

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]`

export const HERO_SLIDES_QUERY = groq`
  *[_type == "heroSlide"] | order(order asc) {
    _id, backgroundImage, mobileImage, overlayOpacity,
    textPosition, mobileTextPosition,
    eyebrow, headline, tagline,
    ctaText, ctaLink, secondaryLinkText, secondaryLink
  }
`


export const SEARCH_QUERY = groq`
  *[_type == "product" && (
    title match $q ||
    tagline match $q ||
    kind match $q ||
    notes.top[] match $q ||
    notes.heart[] match $q ||
    notes.base[] match $q
  )] | order(_score desc, featured desc) [0...8] {
    _id, title, "slug": slug.current, kind, tagline,
    variants[]{ _key, price },
    images[0]{ ..., alt }
  }
`


export const HOME_PAGE_QUERY = groq`
  *[_type == "homePage"][0] {
    heroEyebrow,
    heroTitle,
    heroLede,
    heroCtaText,
    heroCtaLink,
    heroCard1 {
      subtitle, title, link,
      "imageUrl": image.asset->url
    },
    heroCard2 {
      subtitle, title, link,
      "imageUrl": image.asset->url
    },
    heroBadge1,
    heroBadge2,
    introEyebrow, introHeadline, introBody,
    announcementText
  }
`
