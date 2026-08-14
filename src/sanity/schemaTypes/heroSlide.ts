import { defineField, defineType } from 'sanity'

export const heroSlide = defineType({
  name: 'heroSlide',
  title: 'Hero Slide',
  type: 'document',
  fields: [
    defineField({
      name: 'productImage',
      title: 'Product Image (transparent PNG or full banner)',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'secondaryImage',
      title: 'Secondary Product Image (second floating bottle — optional)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      description: 'Small caps line above the headline, e.g. "New Arrival" or "Signature Fragrance"',
    }),
    defineField({
      name: 'headline',
      title: 'Headline (blank = default)',
      type: 'string',
      description: 'Wrap ONE word in *asterisks* to make it italic cream — e.g. "Where fragrance meets *Flames*"',
    }),
    defineField({ name: 'productName', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'price',
      type: 'string',
      description: 'Displayed as-is, e.g. "₹3,800" or "From ₹2,600"',
    }),
    defineField({
      name: 'tagline',
      type: 'text',
      rows: 3,
      description: 'Short paragraph next to the price',
    }),
    defineField({ name: 'ctaText', type: 'string', initialValue: 'Shop Now' }),
    defineField({
      name: 'ctaLink',
      type: 'string',
      description: 'e.g. /product/noor-oud-royale',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'secondaryLinkText', type: 'string', initialValue: 'View collection' }),
    defineField({ name: 'secondaryLink', type: 'string', initialValue: '/collections/all' }),
    defineField({ name: 'order', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'productName', subtitle: 'price', media: 'productImage' },
  },
})
