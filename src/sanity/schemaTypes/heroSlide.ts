import { defineField, defineType } from 'sanity'

export const heroSlide = defineType({
  name: 'heroSlide',
  title: 'Hero Slide',
  type: 'document',
  fields: [
    defineField({
      name: 'productImage',
      title: 'Product Image (transparent PNG preferred)',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'secondaryImage',
      title: 'Secondary Product Image (the second floating bottle)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'productName', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'price', type: 'string',
      description: 'Displayed as-is, e.g. "₹3,800" or "From ₹2,600"',
    }),
    defineField({
      name: 'tagline', type: 'text', rows: 3,
      description: 'Short paragraph shown next to the price',
    }),
    defineField({
      name: 'ctaText', type: 'string', initialValue: 'Shop Now',
    }),
    defineField({
      name: 'ctaLink', type: 'string',
      description: 'e.g. /product/noor-oud-royale or /collections/perfumes',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'secondaryLinkText', type: 'string', initialValue: 'View collection',
    }),
    defineField({
      name: 'secondaryLink', type: 'string', initialValue: '/collections/all',
    }),
    defineField({ name: 'order', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'productName', subtitle: 'price', media: 'productImage' },
  },
})